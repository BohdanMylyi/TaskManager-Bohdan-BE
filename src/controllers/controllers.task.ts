import { Request, Response } from "express";
import csv from "csv-parser";
import { Readable } from "stream";
import { Task } from "@models/model.task";
import { ITask } from "@interfaces/interfaces.task";
import { handleError, appErrors } from "@utils/error.utils";
import { taskMessages } from "@controllers/controllers.constants";
import { parseCSVRowToTask } from "@utils/csv-task.utils";
import { parseTaskQueryParams } from "@controllers/controllers.utils"
import { getTasksFromDB } from "@services/task.services";

export interface CSVTaskRow {
  title: string;
  description?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
}

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const queryParams = parseTaskQueryParams(req.query);
    const result = await getTasksFromDB(queryParams);

    res.json(result);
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
      res.status(404).json(appErrors.notFound(taskMessages.notFound));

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
      res.status(404).json(appErrors.notFound(taskMessages.notFound));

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
      res.status(404).json(appErrors.notFound(taskMessages.notFound));

      return;
    }

    res.json({ message: taskMessages.deleted });
  } catch (error) {
    handleError(res, error);
  }
};

export const uploadTasksFromCSV = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    
    if (!req.file) {
      res.status(400).json(appErrors.badRequest(taskMessages.csvRequired));

      return;
    }

    const rows: CSVTaskRow[] = [];

    const stream = Readable.from(req.file.buffer);

    await new Promise<void>((resolve, reject) => {
      stream
        .pipe(csv())
        .on("data", (row) => rows.push(row))
        .on("end", resolve)
        .on("error", reject);
    });

    if (rows.length === 0) {
      res.status(400).json(appErrors.badRequest(taskMessages.csvEmpty));

      return;
    }

    const tasksToInsert = rows.map(parseCSVRowToTask);

    const created = await Task.insertMany(tasksToInsert);

    res.status(201).json({
      message: taskMessages.imported,
      imported: created.length,
      tasks: created,
    });
  } catch (error) {
    handleError(res, error);
  }
};
