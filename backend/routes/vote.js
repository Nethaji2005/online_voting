const router = require('express').Router();
const { fingerprint, getCandidates, castVote } = require('../controllers/voteController');
const { authMiddleware, verifiedMiddleware } = require('../middleware/auth');

router.post('/fingerprint', authMiddleware, fingerprint);
router.get('/candidates',   authMiddleware, verifiedMiddleware, getCandidates);
router.post('/vote',         authMiddleware, verifiedMiddleware, castVote);

module.exports = router;
