const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const {
  createWatchlistController,
  getUserWatchlistsController,
  addWatchlistItemController,
  removeWatchlistItemController
} = require('../controllers/watchlistController');

router.use(authMiddleware);

router.post('/', createWatchlistController);
router.get('/', getUserWatchlistsController);
router.post('/:id/items', addWatchlistItemController);
router.delete('/:id/items/:stockId', removeWatchlistItemController);

module.exports = router;