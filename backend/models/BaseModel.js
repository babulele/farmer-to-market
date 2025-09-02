const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/mysql.config');

class BaseModel extends Model {}

const createModel = (modelName, schema, options = {}) => {
  const defaultOptions = {
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    sequelize,
    modelName,
    ...options
  };

  BaseModel.init(schema, defaultOptions);
  return BaseModel;
};

module.exports = {
  BaseModel,
  createModel,
  DataTypes
};
