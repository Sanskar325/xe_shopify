const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');

// Create tenant (manual onboarding)
router.post('/', async (req, res) => {
  try {
    const { name, shopUrl, accessToken } = req.body;
    if (!shopUrl || !name) return res.status(400).json({ error: 'Missing fields' });

    const tenant = await prisma.tenant.create({
      data: { name, shopUrl, accessToken }
    });

    res.json(tenant);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const tenants = await prisma.tenant.findMany();
    res.json(tenants);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
