const cron = require('node-cron');
const prisma = require('../prismaClient');
const fetch = require('node-fetch');

async function syncTenant(tenant) {
  try {
    await fetch(`${process.env.BACKEND_URL || 'http://localhost:4000'}/ingest/products/${tenant.id}`, { method: 'POST' });
    await fetch(`${process.env.BACKEND_URL || 'http://localhost:4000'}/ingest/orders/${tenant.id}`, { method: 'POST' });
    await fetch(`${process.env.BACKEND_URL || 'http://localhost:4000'}/ingest/customers/${tenant.id}`, { method: 'POST' });
    console.log(`Synced tenant ${tenant.name}`);
  } catch (err) {
    console.error('syncTenant err', err.message || err);
  }
}

async function syncAllTenants() {
  const tenants = await prisma.tenant.findMany();
  for (const t of tenants) {
    await syncTenant(t);
  }
}

function startScheduler(){
  // every 30 minutes
  cron.schedule('*/30 * * * *', () => {
    console.log('Starting scheduled sync');
    syncAllTenants();
  });
}

module.exports = { startScheduler, syncAllTenants };
