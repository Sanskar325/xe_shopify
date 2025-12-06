const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const { verifyShopifyWebhook } = require('./shopify_hmac');

// use verifyShopifyWebhook on sensitive webhook endpoints


// A simple webhook receiver for orders/products/customers
// IMPORTANT: In production verify HMAC from Shopify before trusting payloads.

router.post('/order', verifyShopifyWebhook, async (req, res) => {
  try {
    const payload = req.body;
    const tenantId = req.headers['x-tenant-id'];
    if (!tenantId) return res.status(400).send('Missing tenant id');

    await prisma.order.upsert({
      where: { shopifyId: payload.id.toString() },
      update: {
        totalPrice: parseFloat(payload.total_price || 0),
        createdAt: new Date(payload.created_at)
      },
      create: {
        shopifyId: payload.id.toString(),
        totalPrice: parseFloat(payload.total_price || 0),
        createdAt: new Date(payload.created_at),
        tenantId
      }
    });

    res.status(200).send('ok');
  } catch (err) {
    console.error(err);
    res.status(500).send('err');
  }
});

router.post('/product', verifyShopifyWebhook, async (req, res) => {
  try {
    const payload = req.body;
    const tenantId = req.headers['x-tenant-id'];
    if (!tenantId) return res.status(400).send('Missing tenant id');

    await prisma.product.upsert({
      where: { shopifyId: payload.id.toString() },
      update: {
        title: payload.title,
        price: parseFloat(payload.variants?.[0]?.price || 0)
      },
      create: {
        shopifyId: payload.id.toString(),
        title: payload.title,
        price: parseFloat(payload.variants?.[0]?.price || 0),
        tenantId
      }
    });

    res.status(200).send('ok');
  } catch (err) {
    console.error(err);
    res.status(500).send('err');
  }
});

router.post('/customer', verifyShopifyWebhook, async (req, res) => {
  try {
    const payload = req.body;
    const tenantId = req.headers['x-tenant-id'];
    if (!tenantId) return res.status(400).send('Missing tenant id');

    await prisma.customer.upsert({
      where: { shopifyId: payload.id.toString() },
      update: {
        email: payload.email,
        firstName: payload.first_name,
        lastName: payload.last_name
      },
      create: {
        shopifyId: payload.id.toString(),
        email: payload.email,
        firstName: payload.first_name,
        lastName: payload.last_name,
        tenantId
      }
    });

    res.status(200).send('ok');
  } catch (err) {
    console.error(err);
    res.status(500).send('err');
  }
});

module.exports = router;
