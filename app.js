import cors from "cors";
import express from "express";
import path from "path";
import { fileURLToPath } from "node:url";

import authRouter from "./routes/auth.js";
import articlesRouter from "./routes/articles.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.resolve(__dirname, "public")));

app.use("/api/auth", authRouter);
app.use("/api/articles", articlesRouter);

export default app;