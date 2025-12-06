const { Worker } = require('bullmq');
const connection = { host: process.env.REDIS_HOST || '127.0.0.1', port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379 };
const prisma = require('../prismaClient');
const fetch = require('node-fetch');

async function callIngest(endpoint) {
  const url = `${process.env.BACKEND_URL || 'http://localhost:4000'}${endpoint}`;
  return fetch(url, { method: 'POST' });
}

const worker = new Worker('syncQueue', async job => {
  const { tenantId } = job.data;
  console.log('Worker: processing tenant', tenantId);
  try {
    await callIngest(`/ingest/products/${tenantId}`);
    await callIngest(`/ingest/orders/${tenantId}`);
    await callIngest(`/ingest/customers/${tenantId}`);
    return { ok: true };
  } catch (err) {
    console.error('Worker sync failed', err);
    throw err;
  }
}, { connection });

process.on('SIGINT', async () => { await worker.close(); process.exit(0); });
module.exports = worker;
