const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class Candidate extends Model {}

Candidate.init(
  {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true
    },
    currentCompany: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    designation: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    totalExperience: {
      type: DataTypes.DECIMAL(4, 1),
      allowNull: true,
      defaultValue: 0
    },
    relevantExperience: {
      type: DataTypes.DECIMAL(4, 1),
      allowNull: true,
      defaultValue: 0
    },
    currentCTC: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      field: 'current_ctc'
    },
    expectedCTC: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      field: 'expected_ctc'
    },
    noticePeriod: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    preferredLocation: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    skills: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: []
    },
    education: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: []
    },
    resumeUrl: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    linkedinUrl: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    githubUrl: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    portfolioUrl: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    aiScore: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      defaultValue: 0,
      field: 'ai_score'
    },
    parsedResumeData: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {}
    }
  },
  {
    sequelize,
    modelName: 'Candidate',
    tableName: 'candidates'
  }
);

module.exports = Candidate;
