const { testConnection } = require('./backend/config/mysql.config');

async function test() {
  try {
    const result = await testConnection();
    console.log('Database connection test result:', result);
  } catch (error) {
    console.error('Database connection test failed:', error);
  } finally {
    process.exit(0);
  }
}

test();
