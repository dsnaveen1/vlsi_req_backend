const app = require('./app');
const config = require('./config/config');
const logger = require('./config/logger');
const { connectDB, sequelize } = require('./config/db');
require('./models');

const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: false });

    app.listen(config.port, () => {
      logger.info(`Server is running on port ${config.port}`);
    });
  } catch (error) {
    logger.error(error);
    process.exit(1);
  }
};

startServer();
