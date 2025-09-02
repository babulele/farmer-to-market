const mysql = require('mysql2/promise');

async function testConnection() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Sure@178',
    database: 'farmer_market'
  });

  try {
    console.log('Testing MySQL connection...');
    await connection.connect();
    console.log('✅ Successfully connected to MySQL');
    
    const [rows] = await connection.execute('SHOW TABLES');
    console.log('\nTables in database:');
    console.table(rows);
    
    return true;
  } catch (error) {
    console.error('❌ MySQL connection error:', error);
    return false;
  } finally {
    await connection.end();
  }
}

testConnection().then(success => {
  if (success) {
    console.log('\n✅ Database check completed successfully');
  } else {
    console.log('\n❌ Database check failed');
  }
  process.exit(success ? 0 : 1);
});
