# Xeno FDE Internship — Multi-tenant Shopify Ingest & Insights

This repository contains a sequenced project ready for submission:

1. 1-backend/  (Express + Prisma + Scheduler + Webhooks)
2. 2-frontend/ (React + Firebase Auth + Dashboard)
3. 3-docs/     (Documentation & architecture)
4. 4-demo-script/ (Demo script)

## Quickstart (local)

### Backend
- cd 1-backend
- copy .env.example to .env and set DATABASE_URL
- npm install
- npx prisma generate
- npx prisma migrate dev --name init
- npm run dev

### Frontend
- cd 2-frontend
- copy .env.example to .env and set Firebase vars + REACT_APP_API_URL
- npm install
- npm start
