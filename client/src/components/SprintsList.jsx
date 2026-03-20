import { useState, useEffect } from 'react';

export default function SprintsList({ projectId }) {
  const [sprints, setSprints] = useState([]);
  const [sprintDetails, setSprintDetails] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      fetchSprints();
    }
  }, [projectId]);

  const fetchSprints = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/projects/${projectId}/sprints`);
      if (res.ok) {
        const data = await res.json();
        setSprints(data);
        // Fetch details for each sprint
        data.forEach(sprint => fetchSprintDetails(sprint.id));
      }
    } catch (error) {
      console.error('Failed to fetch sprints:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSprintDetails = async (sprintId) => {
    try {
      const res = await fetch(`/api/sprints/${sprintId}`);
      if (res.ok) {
        const data = await res.json();
        setSprintDetails(prev => ({ ...prev, [sprintId]: data }));
      }
    } catch (error) {
      console.error('Failed to fetch sprint details:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading sprints...</div>;
  }

  return (
    <div className="sprints-view">
      <h2>Sprints</h2>

      {sprints.length === 0 ? (
        <div className="empty-state">
          <p>No sprints yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="sprints-list-detailed">
          {sprints.map(sprint => {
            const details = sprintDetails[sprint.id];
            const doneCount = details?.tasks_by_status?.find(t => t.status === 'done')?.count || 0;
            const totalCount = details?.total_tasks || 0;
            const progressPercent = totalCount > 0 ? (doneCount / totalCount) * 100 : 0;

            return (
              <div key={sprint.id} className={`sprint-detailed-card ${sprint.status}`}>
                <div className="sprint-card-header">
                  <div>
                    <h3>{sprint.name}</h3>
                    <span className={`status-badge ${sprint.status}`}>{sprint.status}</span>
                  </div>
                  <div className="sprint-dates">
                    {new Date(sprint.start_date).toLocaleDateString()} →{' '}
                    {new Date(sprint.end_date).toLocaleDateString()}
                  </div>
                </div>

                {sprint.goal && (
                  <p className="sprint-goal">
                    <strong>Goal:</strong> {sprint.goal}
                  </p>
                )}

                {sprint.description && (
                  <p className="sprint-description">{sprint.description}</p>
                )}

                {details && (
                  <div className="sprint-metrics">
                    <div className="metric">
                      <div className="metric-label">Tasks</div>
                      <div className="metric-value">
                        {doneCount}/{totalCount}
                        <span className="metric-detail">completed</span>
                      </div>
                    </div>

                    <div className="metric">
                      <div className="metric-label">Story Points</div>
                      <div className="metric-value">
                        {details.tasks_by_status?.reduce((sum, t) => {
                          // This would need proper calculation, showing placeholder
                          return sum + (t.points || 0);
                        }, 0) || 0}
                      </div>
                    </div>

                    <div className="metric">
                      <div className="metric-label">Completion</div>
                      <div className="metric-value">{Math.round(progressPercent)}%</div>
                    </div>
                  </div>
                )}

                {details && (
                  <div className="sprint-status-breakdown">
                    {details.tasks_by_status?.map(status => (
                      <div key={status.status} className={`status-bar ${status.status}`}>
                        <span className="status-name">{status.status}</span>
                        <div className="status-count">{status.count}</div>
                      </div>
                    ))}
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
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
