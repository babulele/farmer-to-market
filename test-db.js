const { Sequelize } = require('sequelize');

// Create a new Sequelize instance
const sequelize = new Sequelize('farmer_market', 'root', 'Sure@178', {
  host: '127.0.0.1',
  port: 3306,
  dialect: 'mysql',
  logging: console.log
});

// Test the connection
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    
    // Show all tables in the database
    const [results] = await sequelize.query('SHOW TABLES');
    console.log('Tables in the database:', results);
    
    process.exit(0);
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
}

testConnection();
