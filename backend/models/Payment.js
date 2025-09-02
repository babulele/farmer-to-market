const { DataTypes, Op } = require('sequelize');
const { sequelize } = require('../config/mysql.config');

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0
    }
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'KES',
    allowNull: false,
    validate: {
      isUppercase: true,
      len: [3, 3]
    }
  },
  paymentMethod: {
    type: DataTypes.ENUM('mpesa', 'cash_on_delivery', 'bank_transfer'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed', 'refunded', 'cancelled'),
    defaultValue: 'pending'
  },
  mpesaReference: {
    type: DataTypes.STRING,
    allowNull: true
  },
  mpesaCheckoutRequestID: {
    type: DataTypes.STRING,
    allowNull: true
  },
  mpesaMerchantRequestID: {
    type: DataTypes.STRING,
    allowNull: true
  },
  mpesaResultCode: {
    type: DataTypes.STRING,
    allowNull: true
  },
  mpesaResultDesc: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  payerPhone: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      is: /^[0-9+\-\s]+$/
    }
  },
  paymentDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  failureReason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  metadata: {
    type: DataTypes.JSON,
    allowNull: true
  },
  orderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'orders',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT'
  },
  userId: {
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
  tableName: 'payments',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ['order_id']
    },
    {
      fields: ['user_id']
    },
    {
      fields: ['status']
    },
    {
      fields: ['mpesa_reference'],
      unique: true,
      where: {
        mpesa_reference: { [Op.ne]: null }
      }
    },
    {
      fields: ['mpesa_checkout_request_id'],
      unique: true,
      where: {
        mpesa_checkout_request_id: { [Op.ne]: null }
      }
    },
    {
      fields: ['mpesa_merchant_request_id'],
      unique: true,
      where: {
        mpesa_merchant_request_id: { [Op.ne]: null }
      }
    },
    {
      fields: ['created_at']
    }
  ]
});

// Format phone number to international format before saving
Payment.beforeCreate((payment) => {
  if (payment.payerPhone) {
    payment.payerPhone = formatPhoneNumber(payment.payerPhone);
  }
});

Payment.beforeUpdate((payment) => {
  if (payment.changed('payerPhone')) {
    payment.payerPhone = formatPhoneNumber(payment.payerPhone);
  }
});

// Helper function to format phone number
function formatPhoneNumber(phoneNumber) {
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
}

// Class methods
Payment.associate = (models) => {
  Payment.belongsTo(models.Order, {
    foreignKey: 'orderId',
    as: 'order'
  });
  
  Payment.belongsTo(models.User, {
    foreignKey: 'userId',
    as: 'user'
  });
};

module.exports = Payment;
