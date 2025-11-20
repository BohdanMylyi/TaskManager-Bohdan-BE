import { Response } from "express";

export const handleError = (res: Response, err: unknown, code = 500) => {
  res.status(code).json({ error: (err as Error).message });
};
