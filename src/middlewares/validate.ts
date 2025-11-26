import { ZodError, ZodTypeAny } from "zod";
import { Request, Response, NextFunction, RequestHandler } from "express";
import { appErrors } from "@utils/error.utils";

export const validate =
  (schema: ZodTypeAny): RequestHandler =>
  (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {

      if (error instanceof ZodError) {
        return res.status(400).json(appErrors.badRequest("Invalid input"));
      }
      
       return res.status(500).json(appErrors.internalServerError());
    }
  };
