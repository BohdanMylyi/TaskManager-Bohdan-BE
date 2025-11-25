import { TaskStatus } from "@interfaces/interfaces.enums";

export interface ITask {
  _id?: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  startDate?: Date | null;
  endDate?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}
