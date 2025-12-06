require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const tenantsRouter = require('./routes/tenants');
const ingestRouter = require('./routes/ingest');
const webhooksRouter = require('./routes/webhooks');
const metricsRouter = require('./routes/metrics');

const { startScheduler } = require('./jobs/scheduler');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '1mb', verify: require('./middleware_raw_body') }));

// Mount Shopify OAuth and HMAC-protected webhooks
const shopifyOAuth = require('./routes/shopify_oauth');
app.use('/shopify', shopifyOAuth);


app.use('/tenants', tenantsRouter);
app.use('/ingest', ingestRouter);
app.use('/webhooks', webhooksRouter);
app.use('/metrics', metricsRouter);
const queueRouter = require('./routes/queue');
app.use('/queue', queueRouter);

const port = process.env.PORT || 4000;
app.listen(port, async () => {
  console.log(`Backend running on ${port}`);
  startScheduler();
});
