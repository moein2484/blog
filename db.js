import mysql from "mysql2/promise";
import config from "./config.js";

const db = mysql.createPool({
  ...config.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});



db.getConnection((error, connection) => {
  if (error) {
    console.log("MySQL Connection Error:", error);
    return;
  }

  console.log("MySQL Connected Successfully!");
  connection.release();
});

export default db;