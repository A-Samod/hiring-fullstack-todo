const todoService = require("../services/todoService");

class TodoController {
  //Get all todos
  async getAllTodos(req, res, next) {
    try {
      const todos = await todoService.getAllTodos();
      res.status(200).json({
        success: true,
        count: todos.length,
        data: todos,
      });
    } catch (error) {
      next(error);
    }
  }

  // Create a new todo
  async createTodo(req, res, next) {
    try {
      const { title, description } = req.body;
      const todo = await todoService.createTodo({ title, description });

      res.status(201).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      next(error);
    }
  }

  // Update a todo
  async updateTodo(req, res, next) {
    try {
      const { id } = req.params;
      const { title, description } = req.body;

      const todo = await todoService.updateTodo(id, { title, description });

      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      next(error);
    }
  }

  // Toggle done status
  async toggleDone(req, res, next) {
    try {
      const { id } = req.params;
      const todo = await todoService.toggleDone(id);

      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete a todo
  async deleteTodo(req, res, next) {
    try {
      const { id } = req.params;
      await todoService.deleteTodo(id);

      res.status(200).json({
        success: true,
        data: {},
        message: "Todo deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TodoController();
