const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/api/user', (req, res) => {
  res.json({
    name: 'Akhila Sri',
    referralCode: 'akhilasri2025',
    totalDonations: 12500
  });
});

app.get('/api/leaderboard', (req, res) => {
  res.json([
    { name: 'Akhila Sri', donations: 12500 },
    { name: 'Ravi Teja', donations: 9800 },
    { name: 'Nikita Rao', donations: 8750 }
  ]);
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
