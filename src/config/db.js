const { Sequelize } = require('sequelize');
const config = require('./config');
const logger = require('./logger');

const sequelize = new Sequelize(config.db.name, config.db.user, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: 'mysql',
  logging: (message) => logger.debug(message),
  define: {
    underscored: true,
    timestamps: true,
    freezeTableName: true
  },
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

const connectDB = async () => {
  await sequelize.authenticate();
  logger.info('MySQL connection established');
};

module.exports = { sequelize, connectDB };
