import { Router } from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTaskById
} from "@controllers/controllers.task";
import { validate } from "@middlewares/validate";
import { createTaskSchema, updateTaskSchema } from "@validation/validation.task";

const router = Router();

router.get("/tasks", getTasks);
router.get("/:id", getTaskById);
router.post("/tasks", validate(createTaskSchema), createTask);
router.put("/tasks/:id", validate(updateTaskSchema), updateTask);
router.delete("/tasks/:id", deleteTask);

export default router;
