// Paste into Postman Pre-request Script to compute HMAC header
// Requires environment variable: SHOPIFY_API_SECRET
const body = pm.request.body.raw || '';
const secret = pm.environment.get('SHOPIFY_API_SECRET');
if (!secret) {
  console.warn('Set SHOPIFY_API_SECRET in Postman environment');
} else {
  const hash = CryptoJS.HmacSHA256(body, secret);
  const signature = CryptoJS.enc.Base64.stringify(hash);
  pm.environment.set('HMAC_SIGNATURE', signature);
  console.log('Computed HMAC:', signature);
}
