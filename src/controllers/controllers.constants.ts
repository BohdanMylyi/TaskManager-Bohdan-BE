export const taskMessages = {
  notFound: "Task",
  deleted: "Task deleted",
  imported: "Tasks imported successfully",
  csvRequired: "CSV file is required",
  csvEmpty: "CSV file is empty",
} as const;

export const sortFields = [
  "createdAt",
  "updatedAt",
  "title",
  "startDate",
  "endDate",
  "status",
];