const express = require('express');
const router = express.Router();
const Withdraw = require('../models/Withdraw');

// Get all withdraw requests
router.get('/withdraws', async (req, res) => {
  const requests = await Withdraw.find().sort({ createdAt: -1 });
  res.json(requests);
});

// Update request status
router.put('/withdraws/:id', async (req, res) => {
  const { status } = req.body;
  await Withdraw.findByIdAndUpdate(req.params.id, { status });
  res.json({ success: true });
});

module.exports = router;