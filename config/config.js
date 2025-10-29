const { Sequelize } = require("sequelize");

// TODO: Replace with your actual database credentials
const sequelize = new Sequelize("dbrecetario", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
