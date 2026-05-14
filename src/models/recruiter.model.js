const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class Recruiter extends Model {}

Recruiter.init(
  {
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      unique: true
    },
    companyId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    designation: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    officialEmail: {
      type: DataTypes.STRING(191),
      allowNull: true,
      validate: {
        isEmail: true
      }
    },
    subscriptionPlan: {
      type: DataTypes.STRING(80),
      allowNull: true,
      defaultValue: 'free'
    },
    trialStatus: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: 'active'
    }
  },
  {
    sequelize,
    modelName: 'Recruiter',
    tableName: 'recruiters'
  }
);

module.exports = Recruiter;
