const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const { fetchShopifyJson } = require('../services/shopify');

// Sync products for a tenant
router.post('/products/:tenantId', async (req, res) => {
  try {
    const { tenantId } = req.params;
    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (!tenant) return res.status(404).json({ error: 'Tenant not found' });

    const data = await fetchShopifyJson(tenant.shopUrl, tenant.accessToken, 'products.json');
    const products = data.products || [];
    for (const p of products) {
      await prisma.product.upsert({
        where: { shopifyId: p.id.toString() },
        update: {
          title: p.title,
          price: parseFloat(p.variants[0]?.price || 0)
        },
        create: {
          shopifyId: p.id.toString(),
          title: p.title,
          price: parseFloat(p.variants[0]?.price || 0),
          tenantId: tenantId
        }
      });
    }
    res.json({ synced: products.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Orders
router.post('/orders/:tenantId', async (req, res) => {
  try {
    const { tenantId } = req.params;
    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (!tenant) return res.status(404).json({ error: 'Tenant not found' });

    const data = await fetchShopifyJson(tenant.shopUrl, tenant.accessToken, 'orders.json?status=any');
    const orders = data.orders || [];
    for (const o of orders) {
      await prisma.order.upsert({
        where: { shopifyId: o.id.toString() },
        update: {
          totalPrice: parseFloat(o.total_price || 0),
          createdAt: new Date(o.created_at)
        },
        create: {
          shopifyId: o.id.toString(),
          totalPrice: parseFloat(o.total_price || 0),
          createdAt: new Date(o.created_at),
          tenantId
        }
      });
    }
    res.json({ synced: orders.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Customers
router.post('/customers/:tenantId', async (req, res) => {
  try {
    const { tenantId } = req.params;
    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (!tenant) return res.status(404).json({ error: 'Tenant not found' });

    const data = await fetchShopifyJson(tenant.shopUrl, tenant.accessToken, 'customers.json');
    const customers = data.customers || [];
    for (const c of customers) {
      await prisma.customer.upsert({
        where: { shopifyId: c.id.toString() },
        update: {
          email: c.email,
          firstName: c.first_name,
          lastName: c.last_name
        },
        create: {
          shopifyId: c.id.toString(),
          email: c.email,
          firstName: c.first_name,
          lastName: c.last_name,
          tenantId
        }
      });
    }
    res.json({ synced: customers.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
