const User = require('../models/User');
const Vote = require('../models/Vote');

exports.getResults = async (req, res) => {
  try {
    const results = await Vote.aggregate([
      { $group: { _id: '$candidate', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const totalVotes = await Vote.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });

    res.json({
      success: true,
      results: results.map(r => ({ candidate: r._id, votes: r.count })),
      totalVotes,
      totalUsers
    });
  } catch (err) {
    console.error('Admin results error:', err);
    res.status(500).json({ error: 'Failed to fetch results.' });
  }
};
