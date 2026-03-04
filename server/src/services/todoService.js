const Todo = require("../models/Todo");

class TodoService {
  // Get all todos
  async getAllTodos() {
    try {
      const todos = await Todo.find().sort({ createdAt: -1 });
      return todos;
    } catch (error) {
      throw error;
    }
  }

  // Create a new todo
  async createTodo(todoData) {
    try {
      const todo = new Todo(todoData);
      await todo.save();
      return todo;
    } catch (error) {
      throw error;
    }
  }

  // get a single todo by ID
  async getTodoById(id) {
    try {
      const todo = await Todo.findById(id);
      if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
      }
      return todo;
    } catch (error) {
      throw error;
    }
  }

  // Update a todo
  async updateTodo(id, updateData) {
    try {
      const todo = await Todo.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true },
      );

      if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
      }

      return todo;
    } catch (error) {
      throw error;
    }
  }

  // Toggle done status
  async toggleDone(id) {
    try {
      const todo = await this.getTodoById(id);
      todo.done = !todo.done;
      await todo.save();
      return todo;
    } catch (error) {
      throw error;
    }
  }

  // Delete a todo
  async deleteTodo(id) {
    try {
      const todo = await Todo.findByIdAndDelete(id);

      if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
      }

      return todo;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new TodoService();
