const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'fallback_jwt_secret';

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }
  try {
    req.user = jwt.verify(header.split(' ')[1], SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

function verifiedMiddleware(req, res, next) {
  if (!req.user.isVerified) {
    return res.status(403).json({ error: 'Fingerprint verification required.' });
  }
  next();
}

function adminMiddleware(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  next();
}

function generateToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '24h' });
}

module.exports = { authMiddleware, verifiedMiddleware, adminMiddleware, generateToken };
