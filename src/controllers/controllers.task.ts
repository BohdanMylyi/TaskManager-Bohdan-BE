import { Request, Response } from "express";
import { Task } from "@models/model.task";
import { ITask } from "@interfaces/interfaces.task";
import { handleError, appErrors } from "../utils/error.utils";

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const tasks: ITask[] = await Task.find();
    res.json(tasks);
  } catch (error) {
    handleError(res, error);
  }
};

export const getTaskById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const task: ITask | null = await Task.findById(req.params.id);

    if (!task) {
      res.status(404).json(appErrors.notFound("Task"));

      return;
    }

    res.json(task);
  } catch (error) {
    handleError(res, error);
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
  } catch (error) {
    console.error(error);
    handleError(res, error);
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
      res.status(404).json(appErrors.notFound("Task"));
      return;
    }

    res.json(updated);
  } catch (error) {
    handleError(res, error);
  }
};

export const deleteTask = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);

    if (!deleted) {
      res.status(404).json(appErrors.notFound("Task"));
      return;
    }

    res.json({ message: "Task deleted" });
  } catch (error) {
    handleError(res, error);
  }
};
