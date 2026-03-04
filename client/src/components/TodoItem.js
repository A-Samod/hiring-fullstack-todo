import React from 'react';
import '../styles/TodoItem.css';

function TodoItem({ todo, onToggleDone, onDelete, onEdit }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`todo-item ${todo.done ? 'done' : ''}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggleDone(todo._id)}
          id={`todo-${todo._id}`}
        />
        <label htmlFor={`todo-${todo._id}`}></label>
      </div>

      <div className="todo-content">
        <h3 className="todo-title">{todo.title}</h3>
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        <div className="todo-meta">
          <span className="todo-date">
            Created {formatDate(todo.createdAt)}
          </span>
          {todo.done && (
            <span className="todo-status">Completed</span>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <button
          onClick={() => onEdit(todo)}
          className="btn-icon btn-edit"
          title="Edit"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(todo._id)}
          className="btn-icon btn-delete"
          title="Delete"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
