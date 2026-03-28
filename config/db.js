const { Pool } = require('pg'); // <-- P besar
require('dotenv').config();

const pool = new Pool({ // <-- harus Pool, bukan pool
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

module.exports = pool;