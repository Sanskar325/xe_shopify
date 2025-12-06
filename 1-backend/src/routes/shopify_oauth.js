const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();
const prisma = require('../prismaClient');

// Redirect merchant to install URL
router.get('/install', (req, res) => {
  const { shop, host } = req.query;
  if (!shop) return res.status(400).send('Missing shop');
  const apiKey = process.env.SHOPIFY_API_KEY;
  const scopes = process.env.SHOPIFY_SCOPES || 'read_products,read_orders,read_customers';
  const redirectUri = `${process.env.BACKEND_URL}/shopify/callback`;
  const installUrl = `https://${shop}/admin/oauth/authorize?client_id=${apiKey}&scope=${encodeURIComponent(scopes)}&redirect_uri=${encodeURIComponent(redirectUri)}`;
  res.redirect(installUrl);
});

// OAuth callback - exchange code for access token
router.get('/callback', async (req, res) => {
  try {
    const { shop, code } = req.query;
    if (!shop || !code) return res.status(400).send('Missing params');
    const tokenRes = await fetch(`https://${shop}/admin/oauth/access_token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_id: process.env.SHOPIFY_API_KEY,
        client_secret: process.env.SHOPIFY_API_SECRET,
        code
      })
    });
    const tokenJson = await tokenRes.json();
    const accessToken = tokenJson.access_token;
    if (!accessToken) return res.status(500).json({ error: 'No access token returned', detail: tokenJson });

    // store tenant (create or update by shopUrl)
    const shopUrl = shop;
    const existing = await prisma.tenant.findFirst({ where: { shopUrl } });
    if (existing) {
      await prisma.tenant.update({ where: { id: existing.id }, data: { accessToken } });
    } else {
      await prisma.tenant.create({ data: { name: shop, shopUrl, accessToken } });
    }

    // Redirect back to a UI page (set a success message)
    res.send('App installed successfully. You can close this window.');
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message || 'err');
  }
});

module.exports = router;
