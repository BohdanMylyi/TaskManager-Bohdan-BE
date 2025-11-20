import { Request, Response } from "express";
import { Task } from "../models/model.task";
import { ITask } from "../types/types.task";
import { handleError } from "../utils/utils.task";

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const tasks: ITask[] = await Task.find();
    res.json(tasks);
  } catch (err) {
    handleError(res, err);
  }
};

export const createTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const createdTask = await Task.create(req.body);

    const task: ITask = {
      ...createdTask.toObject(),
      _id: createdTask._id.toString(),
    };

    res.status(201).json(task);
  } catch (err) {
    handleError(res, err);
  }
};

export const updateTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const updated: ITask | null = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(updated);
  } catch (err) {
    handleError(res, err);
  }
};

export const deleteTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json({ message: "Task deleted" });
  } catch (err) {
    handleError(res, err);
  }
};
