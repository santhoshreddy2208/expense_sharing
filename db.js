
const mysql = require("mysql2/promise");

module.exports = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Santhosh@2208",
  database: "expense_sharing"
});
