const cron = require('node-cron');
const logger = require('../config/logger');

const startPriceSyncJob = () => {
  cron.schedule('*/15 * * * *', async () => {
    logger.info('Running stock price sync job');
    // TODO: Fetch stock prices from external API and update stock_prices table
  });
};

module.exports = startPriceSyncJob;