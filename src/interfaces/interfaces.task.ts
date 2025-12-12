import { Document, Types } from "mongoose";
import { TaskStatus } from "@enums/task.enums";
import { ObjectId } from "mongoose";

export interface ITask {
  _id?: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  startDate: Date | null;
  endDate: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type TaskDocument = Omit<ITask, "_id"> & Document;