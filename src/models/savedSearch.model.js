const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class SavedSearch extends Model {}

SavedSearch.init(
  {
    recruiterId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    searchQuery: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    filters: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {}
    }
  },
  {
    sequelize,
    modelName: 'SavedSearch',
    tableName: 'saved_searches'
  }
);

module.exports = SavedSearch;
