import { useState } from 'react';
import TaskCard from './TaskCard';

function Column({ title, status, tasks, onAddTask, onDeleteTask, onDragStart, onDragOver, onDrop, onTaskClick }) {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [title_value, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAddTask = () => {
    if (!title_value.trim()) return;
    onAddTask(status, title_value, description);
    setTitle('');
    setDescription('');
    setIsAddingTask(false);
  };

  return (
    <div className="column">
      <h2>{title}</h2>
      <div
        className="tasks-container"
        onDragOver={onDragOver}
        onDrop={() => onDrop(status)}
      >
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onDragStart={onDragStart}
              onTaskClick={onTaskClick}
            />
          ))
        ) : (
          <div className="empty-state">No tasks yet</div>
        )}
      </div>

      <div className="add-task-form">
        {!isAddingTask ? (
          <button onClick={() => setIsAddingTask(true)}>+ Add Task</button>
        ) : (
          <>
            <input
              autoFocus
              type="text"
              placeholder="Task title..."
              value={title_value}
              onChange={(e) => setTitle(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddTask();
                }
              }}
              style={{ padding: '8px', marginBottom: '8px', width: '100%', boxSizing: 'border-box' }}
            />
            <textarea
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ minHeight: '60px', marginBottom: '8px', padding: '8px', width: '100%', boxSizing: 'border-box' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={handleAddTask} style={{ flex: 1 }}>Add</button>
              <button
                onClick={() => {
                  setIsAddingTask(false);
                  setTitle('');
                  setDescription('');
                }}
                style={{
                  flex: 1,
                  background: '#cbd5e0',
                  color: '#2d3748'
                }}
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Column;
