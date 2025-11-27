import { z } from "zod";
import { TaskStatus } from "@enums/task.enums";
import { dateString } from "@validation/validation.utils"

export const createTaskSchema = z.object({
  title: z.string().min(4, "Title is required"),
  description: z.string().optional(),
  status: z
    .enum(Object.values(TaskStatus) as [...string[]])
    .default(TaskStatus.Pending),
  startDate: dateString(),
  endDate: dateString(),
});

export const updateTaskSchema = createTaskSchema.partial();
