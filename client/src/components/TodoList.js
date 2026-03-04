import React from 'react';
import TodoItem from './TodoItem';
import '../styles/TodoList.css';

function TodoList({ todos, onToggleDone, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <h3>No todos yet!</h3>
        <p>Create your first todo using the form above.</p>
      </div>
    );
  }

  // Separate active and completed todos
  const activeTodos = todos.filter(todo => !todo.done);
  const completedTodos = todos.filter(todo => todo.done);

  return (
    <div className="todo-list">
      {activeTodos.length > 0 && (
        <div className="todo-section">
          <h2 className="section-title">
            Active Tasks ({activeTodos.length})
          </h2>
          {activeTodos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggleDone={onToggleDone}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}

      {completedTodos.length > 0 && (
        <div className="todo-section">
          <h2 className="section-title">
            Completed Tasks ({completedTodos.length})
          </h2>
          {completedTodos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggleDone={onToggleDone}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TodoList;
