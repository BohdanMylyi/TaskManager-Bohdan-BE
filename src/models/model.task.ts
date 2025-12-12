import { Schema, model, Document, Model } from "mongoose";
import { TaskStatus } from "@enums/task.enums";

export interface TaskDocument extends Document {
  title: string;
  description?: string | null;
  status: TaskStatus;
  startDate: Date | null;
  endDate: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const TaskSchema = new Schema<TaskDocument>(
  {
    title: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: Object.values(TaskStatus),
      default: TaskStatus.Pending,
    },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Task: Model<TaskDocument> = model<TaskDocument>(
  "Task",
  TaskSchema
);
