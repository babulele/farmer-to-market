const { Sequelize } = require('sequelize');
const logger = require('../utils/logger');

// Initialize Sequelize with MySQL
const sequelize = new Sequelize(
  process.env.DB_NAME || 'farmer_market',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: (msg) => logger.debug(msg),
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test the database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection has been established successfully.');
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

// Sync all models
const syncModels = async (force = false) => {
  try {
    await sequelize.sync({ force });
    logger.info('Database synchronized');
  } catch (error) {
    logger.error('Error synchronizing database:', error);
    process.exit(1);
  }
};

module.exports = {
  sequelize