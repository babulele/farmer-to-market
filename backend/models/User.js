const bcrypt = require('bcryptjs');
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/mysql.config');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  phoneNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true,
      is: /^[0-9+\-\s]+$/
    }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      len: [2, 100]
    }
  },
  role: {
    type: DataTypes.ENUM('farmer', 'buyer', 'admin'),
    allowNull: false,
    defaultValue: 'buyer'
  },
  language: {
    type: DataTypes.ENUM('en', 'sw'),
    defaultValue: 'en'
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'users',  // Explicit table name
  timestamps: true,    // Adds createdAt and updatedAt fields
  underscored: true,   // Uses snake_case for column names
  hooks: {
    beforeCreate: async (user) => {
      if (user.phoneNumber) {
        user.phoneNumber = user.formatPhoneNumber(user.phoneNumber);
      }
    },
    beforeUpdate: (user) => {
      if (user.changed('phoneNumber')) {
        user.phoneNumber = user.formatPhoneNumber(user.phoneNumber);
      }
    }
  }
});

// Instance method to format phone number
User.prototype.formatPhoneNumber = function(phoneNumber) {
  if (!phoneNumber) return null;
  
  let number = phoneNumber.replace(/\D/g, '');
  if (number.startsWith('0')) {
    return `254${number.substring(1)}`;
  } else if (number.startsWith('+')) {
    return number.substring(1);
  } else if (number.startsWith('254')) {
    return number;
  } else {
    return `254${number}`;
  }
};

// Instance method to generate verification token
User.prototype.generateVerificationToken = function() {
  return bcrypt.hashSync(this.phoneNumber + Date.now().toString(), 10);
};

// Class methods
User.associate = (models) => {
  // Define associations here
  User.hasMany(models.Product, {
    foreignKey: 'farmerId',
    as: 'products'
  });
  
  User.hasMany(models.Order, {
    foreignKey: 'buyerId',
    as: 'buyerOrders'
  });
  
  User.hasMany(models.Order, {
    foreignKey: 'farmerId',
    as: 'farmerOrders'
  });
};

module.exports = User;
