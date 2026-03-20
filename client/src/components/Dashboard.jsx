import { useState, useEffect } from 'react';

export default function Dashboard({ projectId }) {
  const [stats, setStats] = useState(null);
  const [sprints, setSprints] = useState([]);
  const [epics, setEpics] = useState([]);
  const [activeSprint, setActiveSprint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      fetchDashboardData();
    }
  }, [projectId]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, sprintsRes, epicsRes] = await Promise.all([
        fetch(`/api/projects/${projectId}/stats`),
        fetch(`/api/projects/${projectId}/sprints`),
        fetch(`/api/projects/${projectId}/epics`)
      ]);

      const statsData = statsRes.ok ? await statsRes.json() : null;
      const sprintsData = sprintsRes.ok ? await sprintsRes.json() : [];
      const epicsData = epicsRes.ok ? await epicsRes.json() : [];

      setStats(statsData);
      setSprints(sprintsData);
      setEpics(epicsData);

      // Find active sprint (status = 'active')
      const active = sprintsData.find(s => s.status === 'active');
      if (active) {
        fetchSprintDetails(active.id);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSprintDetails = async (sprintId) => {
    try {
      const res = await fetch(`/api/sprints/${sprintId}`);
      if (res.ok) {
        const data = await res.json();
        setActiveSprint(data);
      }
    } catch (error) {
      console.error('Failed to fetch sprint details:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      {/* Stats Overview */}
      <section className="stats-section">
        <h2>Project Overview</h2>
        <div className="stats-grid">
          {stats && (
            <>
              <div className="stat-card">
                <div className="stat-label">Total Tasks</div>
                <div className="stat-value">{stats.tasks?.total || 0}</div>
                <div className="stat-detail">
                  {stats.tasks?.completed || 0} completed
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Completion Rate</div>
                <div className="stat-value">
                  {stats.tasks?.total > 0
                    ? Math.round((stats.tasks.completed / stats.tasks.total) * 100)
                    : 0}
                  %
                </div>
                <div className="stat-detail">Overall progress</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Story Points</div>
                <div className="stat-value">
                  {stats.story_points_summary?.completed || 0} /
                  {stats.story_points_summary?.total || 0}
                </div>
                <div className="stat-detail">Points completed</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Tasks by Status</div>
                <div className="status-breakdown">
                  {stats.tasks_by_status?.map(s => (
                    <div key={s.status} className="status-item">
                      <span className={`status-badge ${s.status}`}>{s.status}</span>
                      <span>{s.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Active Sprint */}
      {activeSprint && (
        <section className="active-sprint-section">
          <h2>🏃 Active Sprint</h2>
          <div className="sprint-card active">
            <div className="sprint-header">
              <h3>{activeSprint.sprint?.name}</h3>
              <span className="sprint-dates">
                {new Date(activeSprint.sprint?.start_date).toLocaleDateString()} →{' '}
                {new Date(activeSprint.sprint?.end_date).toLocaleDateString()}
              </span>
            </div>
            <p className="sprint-goal">{activeSprint.sprint?.goal}</p>
            <div className="sprint-stats">
              <div>
                <strong>{activeSprint.total_tasks}</strong> tasks
              </div>
              <div>
                <strong>{activeSprint.total_points}</strong> points
              </div>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: activeSprint.total_tasks > 0
                    ? `${(activeSprint.tasks_by_status?.find(t => t.status === 'done')?.count || 0) / activeSprint.total_tasks * 100}%`
                    : '0%'
                }}
              />
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Sprints */}
      <section className="upcoming-sprints">
        <h2>📅 Upcoming Sprints</h2>
        <div className="sprints-list">
          {sprints.filter(s => s.status !== 'active' && s.status !== 'completed').length > 0 ? (
            sprints
              .filter(s => s.status !== 'active' && s.status !== 'completed')
              .map(sprint => (
                <div key={sprint.id} className="sprint-mini">
                  <h4>{sprint.name}</h4>
                  <p className="sprint-dates">
                    {new Date(sprint.start_date).toLocaleDateString()} →{' '}
                    {new Date(sprint.end_date).toLocaleDateString()}
                  </p>
                  <span className={`status-badge ${sprint.status}`}>{sprint.status}</span>
                </div>
              ))
          ) : (
            <p className="empty-message">No upcoming sprints</p>
          )}
        </div>
      </section>

      {/* Epics Overview */}
      <section className="epics-overview">
        <h2>🎯 Epics</h2>
        <div className="epics-grid">
          {epics.length > 0 ? (
            epics.map(epic => (
              <div key={epic.id} className="epic-card">
                <h4>{epic.title}</h4>
                {epic.description && (
                  <p className="epic-description">{epic.description}</p>
                )}
                <span className={`priority-badge ${epic.priority}`}>
                  {epic.priority}
                </span>
              </div>
            ))
          ) : (
            <p className="empty-message">No epics yet</p>
          )}
        </div>
      </section>

      {/* Team Workload */}
      {stats?.team_workload && stats.team_workload.length > 0 && (
        <section className="team-workload">
          <h2>👥 Team Workload</h2>
          <div className="workload-table">
            <div className="workload-header">
              <div>Team Member</div>
              <div>Tasks</div>
              <div>Completed</div>
            </div>
            {stats.team_workload.map(member => (
              <div key={member.assigned_to} className="workload-row">
                <div>{member.assigned_to}</div>
                <div>{member.total}</div>
                <div>
                  {member.completed} / {member.total}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
