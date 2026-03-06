//DAO : Database Acess Object / db에 접근하는 설정을 담당
const mysql = require("mysql2/promise");
const connectionPool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT, //포트 확인하기
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  connectionLimit: 5,
  // debug: true, //실제 싱행을 가늠할 수 있음.
});

module.exports = {
  pool: connectionPool,
};
