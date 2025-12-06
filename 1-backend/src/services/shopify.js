const fetch = require('node-fetch');

async function fetchShopifyJson(shopUrl, accessToken, path) {
  const url = `https://${shopUrl}/admin/api/${process.env.SHOPIFY_API_VERSION || '2024-10'}/${path}`;
  const res = await fetch(url, {
    headers: {
      'X-Shopify-Access-Token': accessToken,
      'Content-Type': 'application/json'
    }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Shopify fetch failed ${res.status}: ${text}`);
  }
  return await res.json();
}

module.exports = { fetchShopifyJson };
