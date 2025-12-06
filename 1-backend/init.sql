CREATE TABLE IF NOT EXISTS "Tenant" (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name TEXT NOT NULL,
  "shopUrl" TEXT NOT NULL,
  "accessToken" TEXT,
  "createdAt" TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "Customer" (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "tenantId" TEXT NOT NULL,
  "shopifyId" TEXT UNIQUE NOT NULL,
  email TEXT,
  "firstName" TEXT,
  "lastName" TEXT,
  FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id)
);

CREATE INDEX IF NOT EXISTS "Customer_tenantId_idx" ON "Customer"("tenantId");

CREATE TABLE IF NOT EXISTS "Product" (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "tenantId" TEXT NOT NULL,
  "shopifyId" TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  price DOUBLE PRECISION,
  FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id)
);

CREATE INDEX IF NOT EXISTS "Product_tenantId_idx" ON "Product"("tenantId");

CREATE TABLE IF NOT EXISTS "Order" (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "tenantId" TEXT NOT NULL,
  "shopifyId" TEXT UNIQUE NOT NULL,
  "totalPrice" DOUBLE PRECISION NOT NULL,
  "createdAt" TIMESTAMP NOT NULL,
  FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id)
);

CREATE INDEX IF NOT EXISTS "Order_tenantId_createdAt_idx" ON "Order"("tenantId", "createdAt");
