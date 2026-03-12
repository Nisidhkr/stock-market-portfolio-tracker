const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const rateLimitMiddleware = require('./middlewares/rateLimitMiddleware');
const errorMiddleware = require('./middlewares/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const stockRoutes = require('./routes/stockRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const alertRoutes = require('./routes/alertRoutes');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimitMiddleware);

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend is healthy'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/stocks', stockRoutes);
app.use('/api/watchlists', watchlistRoutes);
app.use('/api/portfolios', portfolioRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/alerts', alertRoutes);

app.use(errorMiddleware);

module.exports = app;