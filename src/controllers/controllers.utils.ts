import { sortFields } from "@controllers/controllers.constants";
import { SortingValues } from "@enums/task.enums";

export interface TaskQueryParams {
  page: number;
  limit: number;
  sortBy: string;
  order: SortingValues;
}
export const parseTaskQueryParams = (query: any): TaskQueryParams => {
  const lim: number = 10;

  const page = Math.max(1, parseInt(String(query.page), lim) || 1);
  const limit = Math.max(
    1,
    Math.min(100, parseInt(String(query.limit), lim) || lim)
  );

  const sortBy =
  typeof query.sortBy === "string" &&
  Object.values(sortFields).includes(query.sortBy)
    ? query.sortBy
    : sortFields.createdAt;


  const order =
    String(query.order).toLowerCase() === SortingValues.asc
      ? SortingValues.asc
      : SortingValues.desc;

  return { page, limit, sortBy, order };
};
