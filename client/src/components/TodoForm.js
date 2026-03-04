import React, { useState, useEffect } from 'react';
import '../styles/TodoForm.css';

function TodoForm({ onSubmit, editingTodo, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  // Update form when editing a todo
  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
    setErrors({});
  }, [editingTodo]);

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > 200) {
      newErrors.title = 'Title cannot exceed 200 characters';
    }

    if (description.length > 1000) {
      newErrors.description = 'Description cannot exceed 1000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const todoData = {
      title: title.trim(),
      description: description.trim(),
    };

    const success = await onSubmit(todoData);

    if (success) {
      // Reset form on success
      setTitle('');
      setDescription('');
      setErrors({});
    }
  };

  // Handle cancel
  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setErrors({});
    onCancel();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2>{editingTodo ? 'Edit Todo' : 'Add New Todo'}</h2>
      
      <div className="form-group">
        <label htmlFor="title">
          Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo title..."
          className={errors.title ? 'error' : ''}
          maxLength={200}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
        <span className="char-count">{title.length}/200</span>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description (Optional)</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter todo description..."
          rows="3"
          className={errors.description ? 'error' : ''}
          maxLength={1000}
        />
        {errors.description && <span className="error-text">{errors.description}</span>}
        <span className="char-count">{description.length}/1000</span>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTodo ? 'Update Todo' : 'Add Todo'}
        </button>
        {editingTodo && (
          <button type="button" onClick={handleCancel} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TodoForm;
