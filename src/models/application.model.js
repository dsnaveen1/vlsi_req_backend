const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');
const { APPLICATION_STATUS } = require('../utils/constants');

class Application extends Model {}

Application.init(
  {
    candidateId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    jobId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM(...Object.values(APPLICATION_STATUS)),
      allowNull: false,
      defaultValue: APPLICATION_STATUS.APPLIED
    },
    appliedDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    recruiterFeedback: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: 'Application',
    tableName: 'applications'
  }
);

module.exports = Application;
