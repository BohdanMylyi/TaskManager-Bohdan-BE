import express from "express";
import cors from "cors";
import taskRouter from "./routes/routes.task";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", taskRouter);

export default app;
