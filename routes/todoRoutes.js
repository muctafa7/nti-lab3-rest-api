import { Router } from "express";
import {
  createTodo,
  getTodos,
  getTodosByUser,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController.js";

const router = Router();

router.post("/todos", createTodo);
router.get("/todos", getTodos);
router.get("/users/:userId/todos", getTodosByUser);
router.patch("/todos/:id", updateTodo);
router.delete("/todos/:id", deleteTodo);

export default router;
