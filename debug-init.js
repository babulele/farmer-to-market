// Enable debug logging
process.env.DEBUG = 'sequelize:*';
require('dotenv').config();

console.log('Environment Variables:');
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_PORT:', process.env.DB_PORT);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('DB_USER:', process.env.DB_USER);
console.log('NODE_ENV:', process.env.NODE_ENV);

const { sequelize } = require('./backend/config/mysql.config');

async function testConnection() {
  try {
    console.log('\nTesting database connection...');
    await sequelize.authenticate();
    console.log('✅ Database connection successful!');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

async function testModels() {
  try {
    console.log('\nTesting model initialization...');
    const { initModels } = require('./backend/models');
    await initModels();
    console.log('✅ Models initialized successfully!');
    return true;
  } catch (error) {
    console.error('❌ Model initialization failed:', error);
    return false;
  }
}

async function runTests() {
  const connectionOk = await testConnection();
  if (!connectionOk) {
    console.error('❌ Cannot proceed without database connection');
    process.exit(1);
  }

  const modelsOk = await testModels();
  if (!modelsOk) {
    console.error('❌ Model initialization failed');
    process.exit(1);
  }

  console.log('\n✅ All tests passed!');
  process.exit(0);
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

runTests();
