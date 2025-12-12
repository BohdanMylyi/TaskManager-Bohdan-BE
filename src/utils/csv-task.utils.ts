import { CSVTaskRow } from "@controllers/controllers.task";
import { TaskStatus } from "@enums/task.enums";
import { ITask } from "@interfaces/interfaces.task";

export const parseCSVRowToTask = (row: CSVTaskRow): Omit<ITask, "_id"> => ({
  title: row.title,
  description: row.description || "",
  status: Object.values(TaskStatus).includes(row.status as TaskStatus)
  ? (row.status as TaskStatus)
  : TaskStatus.Pending,
  startDate: row.startDate ? new Date(row.startDate) : null,
  endDate: row.endDate ? new Date(row.endDate) : null,
});
