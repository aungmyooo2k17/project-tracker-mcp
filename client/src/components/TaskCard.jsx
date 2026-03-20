function TaskCard({ task, onDelete, onDragStart, onTaskClick }) {
  return (
    <div
      className="task-card"
      draggable
      onDragStart={() => onDragStart(task)}
      onClick={() => onTaskClick?.(task)}
    >
      <div className="task-card-header">
        <h3>{task.title}</h3>
        {task.story_points && (
          <span className="task-points">{task.story_points}pts</span>
        )}
      </div>

      {task.description && <p>{task.description}</p>}

      <div className="task-metadata">
        {task.assigned_to && (
          <div className="task-assignee">
            <span className="assignee-label">👤</span>
            <span>{task.assigned_to}</span>
          </div>
        )}
        {task.priority && (
          <span className={`priority-badge-small ${task.priority}`}>
            {task.priority}
          </span>
        )}
      </div>

      <div className="task-actions">
        <button
          className="task-btn task-btn-delete"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
