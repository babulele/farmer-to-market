const { sequelize, testConnection, syncModels } = require('../config/mysql.config');
const logger = require('../utils/logger');

const initDatabase = async () => {
  try {
    // Test the database connection
    const isConnected = await testConnection();
    if (!isConnected) {
      logger.error('Failed to connect to the database');
      process.exit(1);
    }

    // Sync all models with the database
    // Set force: true to drop and recreate tables (use with caution in production)
    const forceSync = process.env.NODE_ENV !== 'production' && process.env.FORCE_SYNC === 'true';
    
    if (forceSync) {
      logger.warn('WARNING: Force syncing database. This will drop all tables!');
    }

    const syncResult = await syncModels(forceSync);
    if (!syncResult) {
      logger.error('Failed to sync database models');
      process.exit(1);
    }

    logger.info('Database initialization completed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Error initializing database:', error);
    process.exit(1);
  }
};

// Run the initialization
initDatabase();
