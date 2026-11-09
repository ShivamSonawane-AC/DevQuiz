
import "dotenv/config";
import { createPool } from "mysql2/promise";

const pool = createPool({
  host: "localhost",
  user: "root",
  password: process.env.db_password,
  port: 3306,
  database: "DEVQUIZ",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 10
});

export default pool;
