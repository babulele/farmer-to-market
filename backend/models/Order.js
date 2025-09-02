const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/mysql.config');
const { v4: uuidv4 } = require('uuid');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  orderNumber: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    defaultValue: () => `ORD-${uuidv4().substr(0, 8).toUpperCase()}`
  },
  subtotal: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'rejected'),
    defaultValue: 'pending'
  },
  paymentStatus: {
    type: DataTypes.ENUM('pending', 'authorized', 'paid', 'refunded', 'failed'),
    defaultValue: 'pending'
  },
  paymentMethod: {
    type: DataTypes.ENUM('mpesa', 'cash_on_delivery', 'bank_transfer'),
    defaultValue: 'mpesa'
  },
  mpesaReference: {
    type: DataTypes.STRING,
    allowNull: true
  },
  deliveryAddress: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  deliveryInstructions: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  deliveryStatus: {
    type: DataTypes.ENUM('pending', 'scheduled', 'in_transit', 'delivered', 'failed'),
    defaultValue: 'pending'
  },
  estimatedDeliveryDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  actualDeliveryDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  cancellationReason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  buyerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT'
  },
  farmerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT'
  }
}, {
  tableName: 'orders',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['order_number'],
      unique: true
    },
    {
      fields: ['buyer_id']
    },
    {
      fields: ['farmer_id']
    },
    {
      fields: ['status']
    },
    {
      fields: ['payment_status']
    },
    {
      fields: ['created_at']
    }
  ]
});

// Virtual field for total price
Order.prototype.toJSON = function() {
  const values = Object.assign({}, this.get());
  
  // Calculate total based on order items if they're included
  if (this.orderItems && Array.isArray(this.orderItems)) {
    values.total = this.orderItems.reduce((sum, item) => {
      return sum + (item.quantity * item.unitPrice);
    }, 0);
  }
  
  return values;
};

// Class methods
Order.associate = (models) => {
  Order.belongsTo(models.User, {
    foreignKey: 'buyerId',
    as: 'buyer'
  });
  
  Order.belongsTo(models.User, {
    foreignKey: 'farmerId',
    as: 'farmer'
  });
  
  Order.hasMany(models.OrderItem, {
    foreignKey: 'orderId',
    as: 'orderItems'
  });
  
  Order.hasOne(models.Payment, {
    foreignKey: 'orderId',
    as: 'payment'
  });
};

module.exports = Order;
