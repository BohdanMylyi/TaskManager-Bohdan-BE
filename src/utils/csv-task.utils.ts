import { CSVTaskRow } from "@controllers/controllers.task";
import { TaskStatus } from "@enums/task.enums";
import { ITask } from "@interfaces/interfaces.task";

export const parseCSVRowToTask = (row: CSVTaskRow): Omit<ITask, "_id"> => ({
  title: row.title,
  description: row.description || "",
  status: row.status || TaskStatus.Pending,
  startDate: row.startDate ? new Date(row.startDate) : null,
  endDate: row.endDate ? new Date(row.endDate) : null,
});
