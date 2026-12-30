CREATE TABLE "activity_snapshots" (
  "source" TEXT PRIMARY KEY,
  "data" JSONB NOT NULL,
  "updatedAt" TIMESTAMPTZ(3) NOT NULL
);
