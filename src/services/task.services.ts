import { Task } from "@models/model.task";
import type { TaskDocument } from "@interfaces/interfaces.task";
import { TaskQueryParams } from "@controllers/controllers.utils";
import { SortingValues } from "@enums/task.enums";

interface TasksResult {
  tasks: TaskDocument[];
  total: number;
  totalPages: number;
  page: number;
  limit: number;
}

export const getTasksFromDB = async ({
  page,
  limit,
  sortBy,
  order,
}: TaskQueryParams): Promise<TasksResult> => {
  const sortOrder = order === SortingValues.asc ? 1 : -1;

  const [tasks, total] = await Promise.all([
    Task.find({})
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec(),
    Task.countDocuments({}).exec(),
  ]);

  return {
    tasks,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    limit,
  };
};
