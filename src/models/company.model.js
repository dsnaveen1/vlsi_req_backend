const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');
const { COMPANY_TYPES } = require('../utils/constants');

class Company extends Model {}

Company.init(
  {
    companyName: {
      type: DataTypes.STRING(191),
      allowNull: false
    },
    companyType: {
      type: DataTypes.ENUM(...COMPANY_TYPES),
      allowNull: false,
      defaultValue: 'Product'
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    location: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    logoUrl: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    about: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: 'Company',
    tableName: 'companies'
  }
);

module.exports = Company;
