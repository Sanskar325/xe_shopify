const crypto = require('crypto');

function verifyShopifyWebhook(req, res, next) {
  try {
    const secret = process.env.SHOPIFY_API_SECRET || '';
    const hmacHeader = req.get('x-shopify-hmac-sha256') || '';
    const body = req.rawBody || JSON.stringify(req.body);
    const digest = crypto.createHmac('sha256', secret).update(body, 'utf8').digest('base64');
    const provided = Buffer.from(hmacHeader, 'utf8');
    const expected = Buffer.from(digest, 'utf8');
    if (provided.length !== expected.length || !crypto.timingSafeEqual(provided, expected)) {
      return res.status(401).send('HMAC validation failed');
    }
    next();
  } catch (err) {
    console.error('HMAC verify error', err);
    res.status(500).send('error verifying webhook');
  }
}

module.exports = { verifyShopifyWebhook };
