import { useState, useEffect } from 'react';

export default function TaskDetailModal({ task, onClose, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(task);
  const [sprints, setSprints] = useState([]);
  const [epics, setEpics] = useState([]);

  useEffect(() => {
    if (task && task.project_id) {
      fetchRelated();
    }
  }, [task]);

  const fetchRelated = async () => {
    try {
      const [sprintsRes, epicsRes] = await Promise.all([
        fetch(`/api/projects/${task.project_id}/sprints`),
        fetch(`/api/projects/${task.project_id}/epics`)
      ]);

      const sprintsData = sprintsRes.ok ? await sprintsRes.json() : [];
      const epicsData = epicsRes.ok ? await epicsRes.json() : [];

      setSprints(sprintsData);
      setEpics(epicsData);
    } catch (error) {
      console.error('Failed to fetch related data:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? null : (name === 'story_points' || name === 'sprint_id' || name === 'epic_id' ? (value ? parseInt(value) : null) : value)
    }));
  };

  const handleSave = async () => {
    try {
      const updates = {
        title: formData.title,
        description: formData.description,
        status: formData.status,
        priority: formData.priority,
        story_points: formData.story_points,
        assigned_to: formData.assigned_to,
        sprint_id: formData.sprint_id,
        epic_id: formData.epic_id,
        type: formData.type
      };

      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (res.ok) {
        const updated = await res.json();
        onUpdate?.(updated);
        setIsEditing(false);
        setFormData(updated);
      }
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const getSprintName = (sprintId) => {
    return sprints.find(s => s.id === sprintId)?.name || 'None';
  };

  const getEpicTitle = (epicId) => {
    return epics.find(e => e.id === epicId)?.title || 'None';
  };

  if (!task) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal task-detail-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Task Details</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="task-detail-content">
          {/* Task Title */}
          <div className="detail-section">
            <label>Title</label>
            {isEditing ? (
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="detail-input"
              />
            ) : (
              <div className="detail-value">{formData.title}</div>
            )}
          </div>

          {/* Task Type & ID */}
          <div className="detail-row">
            <div className="detail-section">
              <label>Task ID</label>
              <div className="detail-value">#{formData.id}</div>
            </div>
            <div className="detail-section">
              <label>Type</label>
              {isEditing ? (
                <select
                  name="type"
                  value={formData.type || 'task'}
                  onChange={handleChange}
                  className="detail-input"
                >
                  <option value="task">Task</option>
                  <option value="subtask">Subtask</option>
                  <option value="bug">Bug</option>
                </select>
              ) : (
                <span className={`type-badge ${formData.type}`}>
                  {formData.type || 'task'}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="detail-section">
            <label>Description</label>
            {isEditing ? (
              <textarea
                name="description"
                value={formData.description || ''}
                onChange={handleChange}
                className="detail-textarea"
                rows="4"
              />
            ) : (
              <div className="detail-value description">
                {formData.description || '(No description)'}
              </div>
            )}
          </div>

          {/* Status & Priority */}
          <div className="detail-row">
            <div className="detail-section">
              <label>Status</label>
              {isEditing ? (
                <select
                  name="status"
                  value={formData.status || 'pending'}
                  onChange={handleChange}
                  className="detail-input"
                >
                  <option value="pending">Pending</option>
                  <option value="doing">Doing</option>
                  <option value="done">Done</option>
                  <option value="blocked">Blocked</option>
                </select>
              ) : (
                <span className={`status-badge ${formData.status}`}>
                  {formData.status || 'pending'}
                </span>
              )}
            </div>
            <div className="detail-section">
              <label>Priority</label>
              {isEditing ? (
                <select
                  name="priority"
                  value={formData.priority || 'medium'}
                  onChange={handleChange}
                  className="detail-input"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              ) : (
                <span className={`priority-badge ${formData.priority}`}>
                  {formData.priority || 'medium'}
                </span>
              )}
            </div>
          </div>

          {/* Story Points & Assignment */}
          <div className="detail-row">
            <div className="detail-section">
              <label>Story Points</label>
              {isEditing ? (
                <input
                  type="number"
                  name="story_points"
                  value={formData.story_points || ''}
                  onChange={handleChange}
                  className="detail-input"
                  min="0"
                  step="1"
                />
              ) : (
                <div className="detail-value">
                  {formData.story_points || '-'}
                </div>
              )}
            </div>
            <div className="detail-section">
              <label>Assigned To</label>
              {isEditing ? (
                <input
                  type="text"
                  name="assigned_to"
                  value={formData.assigned_to || ''}
                  onChange={handleChange}
                  className="detail-input"
                  placeholder="Developer name"
                />
              ) : (
                <div className="detail-value assignee">
                  {formData.assigned_to ? (
                    <>
                      <span>👤</span> {formData.assigned_to}
                    </>
                  ) : (
                    <span className="unassigned">Unassigned</span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sprint & Epic */}
          <div className="detail-row">
            <div className="detail-section">
              <label>Sprint</label>
              {isEditing ? (
                <select
                  name="sprint_id"
                  value={formData.sprint_id || ''}
                  onChange={handleChange}
                  className="detail-input"
                >
                  <option value="">None</option>
                  {sprints.map(sprint => (
                    <option key={sprint.id} value={sprint.id}>
                      {sprint.name}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="detail-value">
                  {formData.sprint_id ? getSprintName(formData.sprint_id) : '-'}
                </div>
              )}
            </div>
            <div className="detail-section">
              <label>Epic</label>
              {isEditing ? (
                <select
                  name="epic_id"
                  value={formData.epic_id || ''}
                  onChange={handleChange}
                  className="detail-input"
                >
                  <option value="">None</option>
                  {epics.map(epic => (
                    <option key={epic.id} value={epic.id}>
                      {epic.title}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="detail-value">
                  {formData.epic_id ? getEpicTitle(formData.epic_id) : '-'}
                </div>
              )}
            </div>
          </div>

          {/* Metadata */}
          <div className="detail-section metadata">
            <div className="meta-item">
              <span className="meta-label">Created:</span>
              <span>{new Date(formData.created_at).toLocaleString()}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Updated:</span>
              <span>{new Date(formData.updated_at).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="modal-buttons">
          {isEditing ? (
            <>
              <button className="modal-btn modal-btn-primary" onClick={handleSave}>
                Save Changes
              </button>
              <button
                className="modal-btn modal-btn-secondary"
                onClick={() => {
                  setIsEditing(false);
                  setFormData(task);
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className="modal-btn modal-btn-primary"
                onClick={() => setIsEditing(true)}
              >
                Edit Task
              </button>
              <button className="modal-btn modal-btn-secondary" onClick={onClose}>
                Close
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
