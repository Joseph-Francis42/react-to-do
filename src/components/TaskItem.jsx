import React from 'react';

export default function TaskItem({ task, onToggle, onDelete }) {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {
      return '';
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-left">
        <label className="checkbox-wrapper">
          <input
            type="checkbox"
            className="hidden-checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <span className="custom-checkbox">
            <svg
              className="checkmark-icon"
              width="10"
              height="8"
              viewBox="0 0 10 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 1 3.5 6.5 1 4" />
            </svg>
          </span>
        </label>

        <div className="task-details">
          <span className="task-text">{task.text}</span>
          <div className="task-meta">
            <span className={`priority-badge ${task.priority}`}>
              {task.priority}
            </span>
            <span className="task-date">{formatDate(task.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>
      </div>
    </div>
  );
}
