const mysql = require("mysql2");

const db = mysql.createConnection({
  host: DB_HOST,
  user: DB_USER,
  password: "***REMOVED*** ",
  database: DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error("Erro ao conectar:", err);
  } else {
    console.log("MySQL conectado");
  }
});

module.exports = db;