#!/usr/bin/env bash
# demo_run.sh - Automate a demo sequence (non-destructive) for recording.
# Usage: ./demo_run.sh <NGROK_HTTPS_URL> <DEV_STORE_DOMAIN> <TENANT_ID> <SHOPIFY_SECRET>
# Example: ./demo_run.sh https://abcd.ngrok.io your-dev-store.myshopify.com <TENANT_ID> shpss_secret

set -euo pipefail
if [ "$#" -lt 4 ]; then
  echo "Usage: $0 <NGROK_HTTPS_URL> <DEV_STORE_DOMAIN> <TENANT_ID> <SHOPIFY_SECRET>"
  exit 1
fi

NGROK=$1
DEV_STORE=$2
TENANT_ID=$3
SHOPIFY_SECRET=$4

echo "Opening install URL in default browser..."
INSTALL_URL="${NGROK}/shopify/install?shop=${DEV_STORE}"
# open in default browser (cross-platform)
if which xdg-open > /dev/null; then
  xdg-open "$INSTALL_URL"
elif which open > /dev/null; then
  open "$INSTALL_URL"
else
  echo "Please open: $INSTALL_URL"
fi

echo "Waiting 8 seconds for user to accept install (adjust as needed)..."
sleep 8

echo "Enqueueing sync job for tenant ${TENANT_ID}..."
curl -s -X POST "${NGROK}/queue/sync/${TENANT_ID}" -H "Content-Type: application/json" || true
echo "Enqueued."

echo "Simulating webhook POST (order) to backend with HMAC..."
RAW='{"id":12345,"total_price":"49.99","created_at":"2025-01-01T00:00:00Z"}'
HMAC=$(node tools/generate_hmac.js "$RAW" "$SHOPIFY_SECRET")
curl -s -X POST "${NGROK}/webhooks/order"   -H "Content-Type: application/json"   -H "X-Shopify-Hmac-Sha256: $HMAC"   -H "X-Tenant-Id: $TENANT_ID"   -d "$RAW" || true
echo "Webhook simulated."

echo "Demo automation done. Check backend logs and frontend dashboard."
