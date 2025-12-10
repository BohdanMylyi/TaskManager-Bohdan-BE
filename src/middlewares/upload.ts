import multer, { FileFilterCallback } from "multer";
import { Request } from "express";

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  fileFilter: (
    req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
  ): void => {
    
    if (file.mimetype !== "text/csv") {
        
      return cb(new Error("Only CSV files are allowed"));
    }

    cb(null, true);
  },
});
