import { useState, useEffect } from 'react';
import Column from './Column';
import TaskDetailModal from './TaskDetailModal';

function Board({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [sprints, setSprints] = useState([]);
  const [selectedSprint, setSelectedSprint] = useState(null);
  const [draggedTask, setDraggedTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSprintsAndTasks();
  }, [projectId]);

  const fetchSprintsAndTasks = async () => {
    try {
      setLoading(true);
      const sprintsRes = await fetch(`/api/projects/${projectId}/sprints`);
      const sprintsData = sprintsRes.ok ? await sprintsRes.json() : [];
      setSprints(sprintsData);

      // Set first active sprint as default, or first sprint
      const activeSprint = sprintsData.find(s => s.status === 'active');
      if (activeSprint) {
        setSelectedSprint(activeSprint.id);
      } else if (sprintsData.length > 0) {
        setSelectedSprint(sprintsData[0].id);
      }

      fetchTasks();
    } catch (error) {
      console.error('Failed to fetch sprints:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async () => {
    try {
      let url = `/api/projects/${projectId}/tasks`;
      if (selectedSprint) {
        url += `?sprintId=${selectedSprint}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    }
  };

  useEffect(() => {
    if (projectId && selectedSprint !== null) {
      fetchTasks();
    }
  }, [selectedSprint, projectId]);

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const handleAddTask = async (status, title, description) => {
    try {
      const res = await fetch(`/api/projects/${projectId}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, status })
      });
      const newTask = await res.json();
      setTasks([newTask, ...tasks]);
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (status) => {
    if (!draggedTask) return;

    if (draggedTask.status === status) {
      setDraggedTask(null);
      return;
    }

    try {
      const res = await fetch(`/api/tasks/${draggedTask.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const updatedTask = await res.json();
      setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
    } catch (error) {
      console.error('Failed to update task:', error);
    }

    setDraggedTask(null);
  };

  const handleTaskUpdate = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
    setSelectedTask(updatedTask);
  };

  const currentSprint = sprints.find(s => s.id === selectedSprint);

  if (loading) {
    return <div className="loading">Loading board...</div>;
  }

  return (
    <div className="board-container">
      <div className="board-header">
        <h2>📋 Kanban Board</h2>
        {sprints.length > 0 && (
          <div className="sprint-filter">
            <label htmlFor="sprint-select">Filter by Sprint:</label>
            <select
              id="sprint-select"
              value={selectedSprint || ''}
              onChange={(e) => setSelectedSprint(e.target.value ? parseInt(e.target.value) : null)}
              className="sprint-dropdown"
            >
              <option value="">All Sprints</option>
              {sprints.map(sprint => (
                <option key={sprint.id} value={sprint.id}>
                  {sprint.name} ({sprint.status})
                </option>
              ))}
            </select>
            {currentSprint && (
              <div className="sprint-info">
                <span className={`status-badge ${currentSprint.status}`}>
                  {currentSprint.status}
                </span>
                {currentSprint.start_date && (
                  <span className="sprint-dates">
                    {new Date(currentSprint.start_date).toLocaleDateString()} →{' '}
                    {new Date(currentSprint.end_date).toLocaleDateString()}
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="board">
        <Column
          title="Pending"
          status="pending"
          tasks={getTasksByStatus('pending')}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onTaskClick={setSelectedTask}
        />
        <Column
          title="Doing"
          status="doing"
          tasks={getTasksByStatus('doing')}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onTaskClick={setSelectedTask}
        />
        <Column
          title="Done"
          status="done"
          tasks={getTasksByStatus('done')}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onTaskClick={setSelectedTask}
        />
      </div>

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleTaskUpdate}
        />
      )}
    </div>
  );
}

export default Board;
