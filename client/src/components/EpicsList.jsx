import { useState, useEffect } from 'react';

export default function EpicsList({ projectId }) {
  const [epics, setEpics] = useState([]);
  const [epicDetails, setEpicDetails] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      fetchEpics();
    }
  }, [projectId]);

  const fetchEpics = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/projects/${projectId}/epics`);
      if (res.ok) {
        const data = await res.json();
        setEpics(data);
        // Fetch details for each epic
        data.forEach(epic => fetchEpicDetails(epic.id));
      }
    } catch (error) {
      console.error('Failed to fetch epics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEpicDetails = async (epicId) => {
    try {
      const res = await fetch(`/api/epics/${epicId}`);
      if (res.ok) {
        const data = await res.json();
        setEpicDetails(prev => ({ ...prev, [epicId]: data }));
      }
    } catch (error) {
      console.error('Failed to fetch epic details:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading epics...</div>;
  }

  return (
    <div className="epics-view">
      <h2>Epics</h2>

      {epics.length === 0 ? (
        <div className="empty-state">
          <p>No epics yet. Create one to organize your work!</p>
        </div>
      ) : (
        <div className="epics-list-detailed">
          {epics.map(epic => {
            const details = epicDetails[epic.id];
            const completedCount = details?.summary?.completed || 0;
            const totalCount = details?.summary?.total_tasks || 0;
            const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

            return (
              <div key={epic.id} className={`epic-detailed-card ${epic.priority}`}>
                <div className="epic-card-header">
                  <div>
                    <h3>{epic.title}</h3>
                    <span className={`priority-badge ${epic.priority}`}>
                      {epic.priority}
                    </span>
                  </div>
                  {epic.status && (
                    <span className={`status-badge ${epic.status}`}>{epic.status}</span>
                  )}
                </div>

                {epic.description && (
                  <p className="epic-description">{epic.description}</p>
                )}

                {details && details.summary && (
                  <div className="epic-metrics">
                    <div className="metric">
                      <div className="metric-label">Tasks</div>
                      <div className="metric-value">
                        {completedCount}/{totalCount}
                        <span className="metric-detail">completed</span>
                      </div>
                    </div>

                    <div className="metric">
                      <div className="metric-label">Story Points</div>
                      <div className="metric-value">
                        {details.summary.total_points || 0}
                      </div>
                    </div>

                    <div className="metric">
                      <div className="metric-label">Completion</div>
                      <div className="metric-value">{Math.round(progressPercent)}%</div>
                    </div>
                  </div>
                )}

                {details && details.summary && (
                  <div className="epic-status-breakdown">
                    <div className={`status-bar pending`}>
                      <span className="status-name">Pending</span>
                      <div className="status-count">
                        {details.summary.pending}
                      </div>
                    </div>
                    <div className={`status-bar doing`}>
                      <span className="status-name">In Progress</span>
                      <div className="status-count">
                        {details.summary.in_progress}
                      </div>
                    </div>
                    <div className={`status-bar done`}>
                      <span className="status-name">Done</span>
                      <div className="status-count">
                        {details.summary.completed}
                      </div>
                    </div>
                  </div>
                )}

                {details && (
                  <div className="progress-bar large">
                    <div
                      className="progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                )}

                {details && details.tasks && details.tasks.length > 0 && (
                  <div className="epic-tasks">
                    <h4>Tasks ({details.tasks.length})</h4>
                    <div className="task-list-compact">
                      {details.tasks.map(task => (
                        <div key={task.id} className={`task-item ${task.status}`}>
                          <span className="task-id">#{task.id}</span>
                          <span className="task-title">{task.title}</span>
                          {task.story_points && (
                            <span className="task-points">{task.story_points}pts</span>
                          )}
                          <span className={`task-status ${task.status}`}>
                            {task.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
