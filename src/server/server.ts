import dotenv from "dotenv";
import app from "../app";
import { DEFAULT_PORT } from './constants'

dotenv.config();

const PORT = process.env.PORT || DEFAULT_PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
