const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "hr_admin",
  password: "root",
  port: 5432,
});

module.exports = pool;
