const router = require('express').Router();
const { getResults } = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/results', authMiddleware, adminMiddleware, getResults);

module.exports = router;
