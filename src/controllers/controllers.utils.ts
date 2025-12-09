import { sortFields } from "@controllers/controllers.constants";
import { SortingValues } from "@enums/task.enums";

export interface TaskQueryParams {
  page: number;
  limit: number;
  sortBy: string;
  order: SortingValues;
}

export const parseTaskQueryParams = (query: any): TaskQueryParams => {
  const page = Math.max(1, parseInt(String(query.page), 10) || 1);
  const limit = Math.max(
    1,
    Math.min(100, parseInt(String(query.limit), 10) || 10)
  );

  const sortBy =
    typeof query.sortBy === "string" && sortFields.includes(query.sortBy)
      ? query.sortBy
      : "createdAt";

  const order =
    String(query.order).toLowerCase() === SortingValues.asc
      ? SortingValues.asc
      : SortingValues.desc;

  return { page, limit, sortBy, order };
};
