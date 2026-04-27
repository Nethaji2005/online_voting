const bcrypt = require('bcrypt');
const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

exports.register = async (req, res) => {
  try {
    const { username, password, phone } = req.body;
    if (!username || !password || !phone) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (password.length < 4) {
      return res.status(400).json({ error: 'Password must be at least 4 characters.' });
    }
    if (await User.findOne({ username })) {
      return res.status(400).json({ error: 'Username already exists.' });
    }

    const hash = await bcrypt.hash(password, 10);
    await User.create({ username, password: hash, phone });
    res.status(201).json({ success: true, message: 'Registration successful.' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed.' });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: 'Invalid credentials.' });
    }

    // Reset verification on new login
    user.isVerified = false;
    await user.save();

    const token = generateToken({
      userId: user._id,
      username: user.username,
      role: user.role,
      isVerified: false
    });

    res.json({
      success: true,
      token,
      user: {
        username: user.username,
        role: user.role,
        hasVoted: user.hasVoted,
        isVerified: false
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed.' });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found.' });

    res.json({
      success: true,
      user: {
        username: user.username,
        role: user.role,
        phone: user.phone,
        hasVoted: user.hasVoted,
        isVerified: user.isVerified
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get user.' });
  }
};
