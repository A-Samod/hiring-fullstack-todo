const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");
const {
  validateCreateTodo,
  validateUpdateTodo,
  validateTodoId,
  handleValidationErrors,
} = require("../middleware/validator");

router.get("/", todoController.getAllTodos);

router.post(
  "/",
  validateCreateTodo,
  handleValidationErrors,
  todoController.createTodo,
);

router.put(
  "/:id",
  validateUpdateTodo,
  handleValidationErrors,
  todoController.updateTodo,
);

router.patch(
  "/:id/done",
  validateTodoId,
  handleValidationErrors,
  todoController.toggleDone,
);

router.delete(
  "/:id",
  validateTodoId,
  handleValidationErrors,
  todoController.deleteTodo,
);

module.exports = router;
