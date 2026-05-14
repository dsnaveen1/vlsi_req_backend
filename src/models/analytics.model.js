const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class Analytics extends Model {}

Analytics.init(
  {
    recruiterId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    metricType: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    metricValue: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: 0
    },
    metadata: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {}
    },
    trackedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    modelName: 'Analytics',
    tableName: 'analytics'
  }
);

module.exports = Analytics;
