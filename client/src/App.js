import React, { useState, useEffect } from 'react';
import './styles/App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import todoService from './services/todoService';

// Helper function to format error messages
const formatErrorMessage = (error, defaultMessage) => {
  if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
    return error.response.data.errors.map(err => err.message).join(', ');
  }
  return error.response?.data?.error || defaultMessage;
};

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);
  const [todoToDelete, setTodoToDelete] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  // Fetch all todos from API
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await todoService.getAllTodos();
      setTodos(response.data);
    } catch (err) {
      setError('Failed to fetch todos. Please try again.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create a new todo
  const handleCreateTodo = async (todoData) => {
    try {
      setError(null);
      const response = await todoService.createTodo(todoData);
      
      setTodos([response.data, ...todos]);
      
      return true;
    } catch (err) {
      setError(formatErrorMessage(err, 'Failed to create todo'));
      console.error('Error creating todo:', err);
      return false;
    }
  };

  // Update a todo
  const handleUpdateTodo = async (id, todoData) => {
    try {
      setError(null);
      const response = await todoService.updateTodo(id, todoData);
      
      setTodos(todos.map(todo => 
        todo._id === id ? response.data : todo
      ));
      
      setEditingTodo(null);
      return true;
    } catch (err) {
      setError(formatErrorMessage(err, 'Failed to update todo'));
      console.error('Error updating todo:', err);
      return false;
    }
  };

  // Toggle done status
  const handleToggleDone = async (id) => {
    try {
      setError(null);
      
      setTodos(todos.map(todo => 
        todo._id === id ? { ...todo, done: !todo.done } : todo
      ));
      
      const response = await todoService.toggleDone(id);
      
      setTodos(todos.map(todo => 
        todo._id === id ? response.data : todo
      ));
    } catch (err) {
      fetchTodos();
      setError(err.response?.data?.error || 'Failed to toggle todo status');
      console.error('Error toggling todo:', err);
    }
  };

  const handleDeleteRequest = (id) => {
    const selectedTodo = todos.find((todo) => todo._id === id);
    setTodoToDelete(selectedTodo || null);
  };

  const handleCancelDelete = () => {
    setTodoToDelete(null);
  };

  // Delete a todo
  const handleConfirmDelete = async () => {
    if (!todoToDelete) {
      return;
    }

    try {
      setError(null);
      const todoId = todoToDelete._id;

      setTodos(todos.filter((todo) => todo._id !== todoId));
      setTodoToDelete(null);

      await todoService.deleteTodo(todoId);
    } catch (err) {
      fetchTodos();
      setTodoToDelete(null);
      setError(err.response?.data?.error || 'Failed to delete todo');
      console.error('Error deleting todo:', err);
    }
  };

  // Start editing a todo
  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>TODO App</h1>
          <p className="subtitle">Organize your tasks efficiently</p>
        </header>

        {error && (
          <div className="error-message">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="close-btn">×</button>
          </div>
        )}

        <TodoForm
          onSubmit={editingTodo ? (data) => handleUpdateTodo(editingTodo._id, data) : handleCreateTodo}
          editingTodo={editingTodo}
          onCancel={handleCancelEdit}
        />

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading todos...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggleDone={handleToggleDone}
            onDelete={handleDeleteRequest}
            onEdit={handleEditTodo}
          />
        )}

        <footer className="app-footer">
          <p>
            {todos.length === 0 
              ? 'No todos yet. Add one above!' 
              : `${todos.filter(t => !t.done).length} of ${todos.length} tasks remaining`
            }
          </p>
        </footer>
      </div>

      {todoToDelete && (
        <div className="modal-overlay" role="presentation" onClick={handleCancelDelete}>
          <div
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="delete-modal-title">Delete task?</h2>
            <p>
              <strong>{todoToDelete.title}</strong> will be permanently removed.
            </p>
            <p>This action cannot be undone.</p>
            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={handleCancelDelete}>
                Cancel
              </button>
              <button type="button" className="btn btn-danger" onClick={handleConfirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
