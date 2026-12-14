import express from "express";
import cors from "cors";

import { errorHandler } from "./src/middleware/error.middleware";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(errorHandler);






export default app;