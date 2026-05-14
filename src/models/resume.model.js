const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class Resume extends Model {}

Resume.init(
  {
    candidateId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    fileName: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    originalName: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    fileUrl: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    mimeType: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    parsedData: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {}
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'uploaded'
    }
  },
  {
    sequelize,
    modelName: 'Resume',
    tableName: 'resumes'
  }
);

module.exports = Resume;
