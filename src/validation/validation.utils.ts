import { z, ZodType } from "zod";
import { isValidDateString } from "@utils/date.utils";
import { ERROR_MESSAGES } from "@enums/task.enums";

export const dateString = (): ZodType<string | undefined> =>
  z.string().optional().refine(isValidDateString, {
    message: ERROR_MESSAGES.INVALID_DATE,
  });
