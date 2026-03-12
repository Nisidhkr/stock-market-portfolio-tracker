const app = require('./app');
const env = require('./config/env');
const logger = require('./config/logger');
const startPriceSyncJob = require('./jobs/priceSyncJob');
const startAlertCheckerJob = require('./jobs/alertCheckerJob');

app.listen(env.port, () => {
  logger.info(`Server running on port ${env.port}`);
  startPriceSyncJob();
  startAlertCheckerJob();
});