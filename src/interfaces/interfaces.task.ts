import { Document } from "mongoose";
import { TaskStatus } from "@enums/task.enums";

export interface ITask {
  title: string;
  description?: string | null;
  status: TaskStatus;
  startDate: Date | null;
  endDate: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type TaskDocument = ITask & Document;
