const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');
const { JOB_STATUS } = require('../utils/constants');

class Job extends Model {}

Job.init(
  {
    title: {
      type: DataTypes.STRING(191),
      allowNull: false
    },
    companyId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    recruiterId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    location: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    experienceRequired: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    ctcMin: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    ctcMax: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    requiredSkills: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: []
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    employmentType: {
      type: DataTypes.STRING(80),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM(...Object.values(JOB_STATUS)),
      allowNull: false,
      defaultValue: JOB_STATUS.PUBLISHED
    },
    aiKeywords: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: []
    }
  },
  {
    sequelize,
    modelName: 'Job',
    tableName: 'jobs'
  }
);

module.exports = Job;
