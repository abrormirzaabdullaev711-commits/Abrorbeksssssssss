const { Sequelize } = require('sequelize');
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '../.env'), quiet: true });

// PostgreSQL TIMESTAMP ustunlarida vaqt mintaqasi saqlanmaydi.
require('pg').types.setTypeParser(1114, value => new Date(value.replace(' ', 'T') + 'Z'));

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
    logging: false,
  }
);

module.exports = sequelize;
