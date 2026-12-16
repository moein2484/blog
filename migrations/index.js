import db from "../db";
import fs from "fs";
import path from "path";

const migrate = () => {
  const createUsersTableSql = fs.readFileSync(
    path.resolve(__dirname, "./users-ddl.sql"),
    "utf-8",
  );

  const createArticlesTableSql = fs.readFileSync(
    path.resolve(__dirname, "./articles-ddl.sql"),
    "utf-8",
  );

  const createTagsTableSql = fs.readFileSync(
    path.resolve(__dirname, "./tags-ddl.sql"),
    "utf-8",
  );

  const createArticlesTagsTableSql = fs.readFileSync(
    path.resolve(__dirname, "./articles-tags-ddl.sql"),
    "utf-8",
  );

  try {
    db.query(createUsersTableSql);
    db.query(createArticlesTableSql);
    db.query(createTagsTableSql);
    db.query(createArticlesTagsTableSql);
  } catch (err) {
    throw err;
  }
};

migrate();
