const { sequelize } = require('../config/mysql.config');

// Import all models
const User = require('./User');
const Product = require('./Product');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Payment = require('./Payment');

// Set up model associations
const setupAssociations = () => {
  // User associations
  User.associate({ Product, Order, OrderItem, Payment });
  
  // Product associations
  Product.associate({ User, OrderItem });
  
  // Order associations
  Order.associate({ User, OrderItem, Payment });
  
  // OrderItem associations
  OrderItem.associate({ Order, Product });
  
  // Payment associations
  Payment.associate({ Order, User });
};

// Initialize all models and associations
const initModels = async () => {
  try {
    // Test the database connection
    await sequelize.authenticate();
    
    // Set up model associations
    setupAssociations();
    
    // Sync all models with the database
    await sequelize.sync({ alter: process.env.NODE_ENV !== 'production' });
    
    console.log('Database models initialized successfully');
  } catch (error) {
    console.error('Error initializing database models:', error);
    process.exit(1);
  }
};

module.exports = {
  sequelize,
  initModels,
  User,
  Product,
  Order,
  OrderItem,
  Payment
};
