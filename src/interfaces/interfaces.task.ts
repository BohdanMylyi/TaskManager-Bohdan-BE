import { Document, Types } from "mongoose";
import { TaskStatus } from "@enums/task.enums";

export interface ITask {
  _id: Types.ObjectId;
  title: string;
  description?: string | null;
  status: TaskStatus;
  startDate: Date | null;
  endDate: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type TaskDocument = ITask & Document;
