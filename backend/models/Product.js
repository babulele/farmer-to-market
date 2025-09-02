const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/mysql.config');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 100]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  category: {
    type: DataTypes.ENUM('grains', 'vegetables', 'fruits', 'tubers', 'legumes', 'other'),
    allowNull: false
  },
  pricePerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  unit: {
    type: DataTypes.ENUM('kg', 'g', 'piece', 'dozen', 'sack', 'bag'),
    defaultValue: 'kg'
  },
  availableQuantity: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false
  },
  harvestDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  images: {
    type: DataTypes.JSON, // Stores array of image URLs
    defaultValue: []
  },
  farmerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  }
}, {
  tableName: 'products',
  timestamps: true,
  underscored: true,
  indexes: [
    // For faster text search
    {
      type: 'FULLTEXT',
      fields: ['name', 'description']
    },
    // For filtering
    {
      fields: ['category']
    },
    {
      fields: ['location']
    },
    {
      fields: ['is_active']
    },
    {
      fields: ['farmer_id']
    }
  ]
});

// Class methods
Product.associate = (models) => {
  Product.belongsTo(models.User, {
    foreignKey: 'farmerId',
    as: 'farmer'
  });
  
  Product.hasMany(models.OrderItem, {
    foreignKey: 'productId',
    as: 'orderItems'
  });
};

module.exports = Product;
