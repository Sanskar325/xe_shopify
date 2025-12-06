const { Queue } = require('bullmq');
const connection = { host: process.env.REDIS_HOST || '127.0.0.1', port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379 };
const syncQueue = new Queue('syncQueue', { connection });

async function enqueueSync(tenantId) {
  await syncQueue.add('tenant-sync', { tenantId }, {
    attempts: 5,
    backoff: { type: 'exponential', delay: 10000 } // 10s base
  });
}

module.exports = { enqueueSync };
