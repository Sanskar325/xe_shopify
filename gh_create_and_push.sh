#!/usr/bin/env bash
# gh_create_and_push.sh <GITHUB_ORG_OR_USER> <REPO_NAME> <VERCEL_TOKEN> <VERCEL_ORG_ID> <VERCEL_PROJECT_ID> <RAILWAY_API_KEY>
# Example: ./gh_create_and_push.sh yourusername xeno-fde <VERCEL_TOKEN> <VERCEL_ORG_ID> <VERCEL_PROJECT_ID> <RAILWAY_API_KEY>

set -euo pipefail
if [ "$#" -lt 6 ]; then
  echo "Usage: $0 <owner> <repo> <VERCEL_TOKEN> <VERCEL_ORG_ID> <VERCEL_PROJECT_ID> <RAILWAY_API_KEY>"
  exit 1
fi

OWNER=$1
REPO=$2
VERCEL_TOKEN=$3
VERCEL_ORG_ID=$4
VERCEL_PROJECT_ID=$5
RAILWAY_API_KEY=$6

echo "Creating GitHub repo ${OWNER}/${REPO} ..."
gh repo create "${OWNER}/${REPO}" --private --source=. --remote=origin --push

echo "Setting repository secrets..."
gh secret set VERCEL_TOKEN --body "$VERCEL_TOKEN"
gh secret set VERCEL_ORG_ID --body "$VERCEL_ORG_ID"
gh secret set VERCEL_PROJECT_ID --body "$VERCEL_PROJECT_ID"
gh secret set RAILWAY_API_KEY --body "$RAILWAY_API_KEY"

echo "Done. Repo created and secrets set."
