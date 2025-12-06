#!/bin/bash
set -e
# Usage: ./git_init_and_push.sh <GIT_REMOTE_URL>
if [ -z "$1" ]; then
  echo "Usage: $0 <git-remote-url>"
  exit 1
fi
REMOTE=$1
git init
git branch -M main
git add .
git commit -m "Initial commit: Xeno FDE Internship project"
git remote add origin $REMOTE
git push -u origin main
echo "Pushed to $REMOTE"
