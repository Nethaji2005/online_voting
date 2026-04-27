const User = require('../models/User');
const Vote = require('../models/Vote');
const { generateToken } = require('../middleware/auth');

// Hardcoded candidates (could be from DB in a real app)
const CANDIDATES = [
  { id: 'alice',  name: 'Alice Johnson',   party: 'Progressive Alliance Party' },
  { id: 'bob',    name: 'Bob Smith',        party: 'National Unity Front' },
  { id: 'carol',  name: 'Carol Williams',   party: "People's Democratic League" }
];

exports.fingerprint = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ error: 'User not found.' });

    user.isVerified = true;
    await user.save();

    const token = generateToken({
      userId: user._id,
      username: user.username,
      role: user.role,
      isVerified: true
    });

    res.json({ success: true, message: 'Fingerprint verified.', token });
  } catch (err) {
    console.error('Fingerprint error:', err);
    res.status(500).json({ error: 'Verification failed.' });
  }
};

exports.getCandidates = async (req, res) => {
  // Check if user already voted
  const user = await User.findById(req.user.userId);
  res.json({ success: true, candidates: CANDIDATES, hasVoted: user?.hasVoted || false });
};

exports.castVote = async (req, res) => {
  try {
    const { candidate } = req.body;
    if (!candidate) return res.status(400).json({ error: 'Please select a candidate.' });

    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    if (user.hasVoted) return res.status(400).json({ error: 'You have already voted!' });

    // Validate candidate name
    const valid = CANDIDATES.some(c => c.name === candidate);
    if (!valid) return res.status(400).json({ error: 'Invalid candidate.' });

    await Vote.create({ userId: user._id, candidate });
    user.hasVoted = true;
    await user.save();

    // Non-blocking SMS
    sendSMS(user.phone, 'Your vote has been successfully recorded.').catch(err => {
      console.error('[SMS BACKGROUND ERROR]', err.message);
    });

    res.json({ success: true, message: 'Vote recorded successfully.', candidate });
  } catch (err) {
    console.error('Vote error:', err);
    res.status(500).json({ error: 'Voting failed.' });
  }
};

async function sendSMS(phone, message) {
  const sid = process.env.TWILIO_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE;

  if (!sid || sid === 'your_twilio_account_sid') {
    console.log(`[SMS SKIPPED] To: ${phone} | ${message}`);
    return;
  }
  try {
    const client = require('twilio')(sid, token);
    const result = await client.messages.create({ body: message, from, to: phone });
    console.log(`[SMS SENT] SID: ${result.sid}`);
  } catch (err) {
    console.error('[SMS ERROR]', err.message);
  }
}
