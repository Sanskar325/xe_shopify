const express = require('express');
const router = express.Router();
const { enqueueSync } = require('../queues/producer');

router.post('/sync/:tenantId', async (req, res) => {
  try {
    const { tenantId } = req.params;
    await enqueueSync(tenantId);
    res.json({ enqueued: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
