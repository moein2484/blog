import app from "./app.js";
import db from "./db.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// مدیریت خطاهای پیش‌بینی‌نشده
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

// مدیریت Promiseهای بدون catch
process.on("unhandledRejection", (error) => {
  console.error("Unhandled Rejection:", error);

  shutdown("UNHANDLED_REJECTION", 1);
});

// مدیریت خاموش شدن برنامه
const shutdown = (signal, exitCode = 0) => {
  console.log(`${signal} received. Shutting down...`);

  server.close(async () => {
    try {
      await db.end();
      console.log("Database pool closed.");
    } catch (error) {
      console.error("Database shutdown error:", error);
      exitCode = 1;
    }

    process.exit(exitCode);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));