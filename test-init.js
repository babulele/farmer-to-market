require('dotenv').config();
const { sequelize } = require('./backend/config/mysql.config');
const { initModels } = require('./backend/models');

async function testInitialization() {
  try {
    // Test database connection
    console.log('Testing database connection...');
    await sequelize.authenticate();
    console.log('Database connection successful!');
    
    // Initialize models
    console.log('Initializing models...');
    await initModels();
    console.log('Models initialized successfully!');
    
    // Test model sync
    console.log('Syncing models...');
    await sequelize.sync({ alter: true });
    console.log('Models synced successfully!');
    
    console.log('Initialization test completed successfully!');
  } catch (error) {
    console.error('Initialization test failed:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

testInitialization();
