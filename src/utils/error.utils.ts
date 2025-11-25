import { Response } from "express";

export const handleError = (res: Response, error: unknown, code = 500): void => {
  res.status(code).json({ error: (error as Error).message });
};

export const appErrors = {
  notFound: <T extends string>(item: T) => ({
    error: `${item} not found` as const,
  }),

  internalServerError: () => ({
    error: "Internal server error" as const,
  }),

  badRequest: (message: string) => ({
    error: message,
  }),
};
