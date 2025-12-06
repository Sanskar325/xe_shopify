/*
Usage: node generate_hmac.js '<raw_json_body>' '<shopify_secret>'
Example:
node generate_hmac.js '{"id":123,"total_price":"9.99"}' 'shpss_...'
*/
const crypto = require('crypto');
const fs = require('fs');

const body = process.argv[2] || '';
const secret = process.argv[3] || process.env.SHOPIFY_API_SECRET || '';

if (!body || !secret) {
  console.error('Usage: node generate_hmac.js <raw_body> <shopify_secret>');
  process.exit(2);
}

const digest = crypto.createHmac('sha256', secret).update(body, 'utf8').digest('base64');
console.log(digest);
