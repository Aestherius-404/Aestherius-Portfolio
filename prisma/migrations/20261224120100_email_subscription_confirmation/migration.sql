ALTER TABLE "EmailSubscription"
  ALTER COLUMN "status" SET DEFAULT 'PENDING',
  ADD COLUMN "verifiedAt" TIMESTAMP(3),
  ADD COLUMN "verificationTokenHash" TEXT,
  ADD COLUMN "verificationExpiresAt" TIMESTAMP(3),
  ADD COLUMN "verificationSentAt" TIMESTAMP(3);

CREATE UNIQUE INDEX "EmailSubscription_verificationTokenHash_key"
  ON "EmailSubscription"("verificationTokenHash");

UPDATE "EmailSubscription"
SET "status" = 'PENDING'
WHERE "status" = 'ACTIVE';
