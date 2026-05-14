const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class AtsPipeline extends Model {}

AtsPipeline.init(
  {
    candidateId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    recruiterId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    stage: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'New'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: 'AtsPipeline',
    tableName: 'ats_pipeline'
  }
);

module.exports = AtsPipeline;
