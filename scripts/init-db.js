require('dotenv').config();
const { sequelize } = require('../backend/config/mysql.config');
const { initModels } = require('../backend/models');

const initDatabase = async () => {
  try {
    console.log('Initializing database...');
    
    // Initialize models and sync with database
    await initModels();
    
    console.log('Database initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
};

// Run the initialization
initDatabase();
