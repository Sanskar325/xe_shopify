const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');

// GET metrics for tenant
router.get('/:tenantId', async (req, res) => {
  try {
    const { tenantId } = req.params;

    const totalCustomers = await prisma.customer.count({ where: { tenantId } });
    const totalOrders = await prisma.order.count({ where: { tenantId } });
    const totalRevenueRaw = await prisma.order.aggregate({
      _sum: { totalPrice: true },
      where: { tenantId }
    });
    const totalRevenue = totalRevenueRaw._sum.totalPrice || 0;

    const from = new Date();
    from.setDate(from.getDate() - 30);
    const orders = await prisma.order.findMany({
      where: { tenantId, createdAt: { gte: from } },
      orderBy: { createdAt: 'asc' }
    });

    const ordersByDate = {};
    for (const o of orders) {
      const d = o.createdAt.toISOString().slice(0,10);
      ordersByDate[d] = (ordersByDate[d] || 0) + 1;
    }
    const ordersByDateArray = Object.entries(ordersByDate).map(([date, count]) => ({ date, count }));

    // Placeholder topCustomers - requires mapping orders to customers
    const topCustomers = [];

    res.json({ totalCustomers, totalOrders, totalRevenue, ordersByDate: ordersByDateArray, topCustomers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
