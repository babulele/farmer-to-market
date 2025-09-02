const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/mysql.config');

const OrderItem = sequelize.define('OrderItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  quantity: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0.01
    }
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  unit: {
    type: DataTypes.STRING,
    allowNull: false
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'products',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT'
  },
  orderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'orders',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  }
}, {
  tableName: 'order_items',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['product_id']
    },
    {
      fields: ['order_id']
    }
  ]
});

// Virtual field for total price
OrderItem.prototype.toJSON = function() {
  const values = Object.assign({}, this.get());
  values.totalPrice = this.quantity * this.unitPrice;
  return values;
};

// Class methods
OrderItem.associate = (models) => {
  OrderItem.belongsTo(models.Product, {
    foreignKey: 'productId',
    as: 'product'
  });
  
  OrderItem.belongsTo(models.Order, {
    foreignKey: 'orderId',
    as: 'order'
  });
};

module.exports = OrderItem;
