import { z, ZodType } from "zod";

export const dateString = (): ZodType<string | undefined> =>
  z
    .string()
    .optional()
    .refine((val) => !val || !isNaN(Date.parse(val)), {
      message: "Invalid date format",
    });
