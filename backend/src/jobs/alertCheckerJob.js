const cron = require('node-cron');
const logger = require('../config/logger');

const startAlertCheckerJob = () => {
  cron.schedule('*/10 * * * *', async () => {
    logger.info('Running alert checker job');
    // TODO: Check alerts against latest stock prices and send notifications
  });
};

module.exports = startAlertCheckerJob;