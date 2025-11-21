import dotenv from "dotenv";

import app from "../app";
import { DEFAULT_PORT } from './constants'
import connectDB from "../config/config.db";

dotenv.config();

const PORT = process.env.PORT || DEFAULT_PORT;

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
