-- CreateTable
CREATE TABLE "Configuration" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT,
    "bladeId" TEXT NOT NULL,
    "forehandRubberId" TEXT NOT NULL,
    "backhandRubberId" TEXT NOT NULL,
    "speed" REAL NOT NULL,
    "spin" REAL NOT NULL,
    "control" REAL NOT NULL,
    "totalWeight" REAL NOT NULL,
    "balance" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Configuration_slug_key" ON "Configuration"("slug");
