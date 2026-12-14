-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT,
    "image" TEXT,
    "role" TEXT NOT NULL DEFAULT 'EXPLORER',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refreshToken" TEXT,
    "accessToken" TEXT,
    "expiresAt" INTEGER,
    "tokenType" TEXT,
    "scope" TEXT,
    "idToken" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "UserPreference" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "theme" TEXT NOT NULL DEFAULT 'deep-space',
    "reducedMotion" BOOLEAN NOT NULL DEFAULT false,
    "lowPerformance" BOOLEAN NOT NULL DEFAULT false,
    "soundEnabled" BOOLEAN NOT NULL DEFAULT false,
    "highContrast" BOOLEAN NOT NULL DEFAULT false,
    "showPlanetLabels" BOOLEAN NOT NULL DEFAULT true,
    "defaultSimSpeed" REAL NOT NULL DEFAULT 1.0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "UserPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Planet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "orderFromSun" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "diameterKm" REAL NOT NULL,
    "massKg" TEXT NOT NULL,
    "gravityMs2" REAL NOT NULL,
    "orbitalPeriodDays" REAL NOT NULL,
    "rotationPeriodHours" REAL NOT NULL,
    "meanTempCelsius" REAL NOT NULL,
    "minTempCelsius" REAL,
    "maxTempCelsius" REAL,
    "distanceFromSunAU" REAL NOT NULL,
    "distanceFromSunKm" REAL NOT NULL,
    "axialTiltDeg" REAL NOT NULL,
    "eccentricity" REAL NOT NULL,
    "knownMoonsCount" INTEGER NOT NULL,
    "hasRings" BOOLEAN NOT NULL DEFAULT false,
    "atmosphere" JSONB NOT NULL,
    "notableDiscoveries" JSONB NOT NULL,
    "accentColor" TEXT NOT NULL,
    "texturePath" TEXT,
    "dataSource" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "CelestialObject" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "objectType" TEXT NOT NULL,
    "parentPlanetId" TEXT,
    "description" TEXT NOT NULL,
    "diameterKm" REAL,
    "orbitalPeriodDays" REAL,
    "distanceFromParentKm" REAL,
    "discoveredYear" TEXT,
    "dataSource" TEXT NOT NULL,
    "sourceUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "CelestialObject_parentPlanetId_fkey" FOREIGN KEY ("parentPlanetId") REFERENCES "Planet" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AstronomyImage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "externalId" TEXT NOT NULL,
    "mediaType" TEXT NOT NULL DEFAULT 'image',
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "hdImageUrl" TEXT,
    "thumbnailUrl" TEXT,
    "captureDate" DATETIME NOT NULL,
    "attribution" TEXT,
    "keywordsJson" TEXT NOT NULL DEFAULT '[]',
    "source" TEXT NOT NULL,
    "sourceUrl" TEXT,
    "retrievedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "AsteroidEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "neoReferenceId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nasaJplUrl" TEXT,
    "absoluteMagnitudeH" REAL,
    "estimatedDiameterMinKm" REAL NOT NULL,
    "estimatedDiameterMaxKm" REAL NOT NULL,
    "isPotentiallyHazardous" BOOLEAN NOT NULL,
    "isSentryObject" BOOLEAN NOT NULL DEFAULT false,
    "closeApproachDate" DATETIME NOT NULL,
    "relativeVelocityKmS" REAL NOT NULL,
    "relativeVelocityKmH" REAL NOT NULL,
    "missDistanceKm" REAL NOT NULL,
    "missDistanceLunar" REAL NOT NULL,
    "orbitingBody" TEXT NOT NULL DEFAULT 'Earth',
    "source" TEXT NOT NULL DEFAULT 'NASA NeoWs',
    "retrievedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Favorite" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "planetId" TEXT,
    "celestialObjectId" TEXT,
    "note" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Favorite_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Favorite_planetId_fkey" FOREIGN KEY ("planetId") REFERENCES "Planet" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Favorite_celestialObjectId_fkey" FOREIGN KEY ("celestialObjectId") REFERENCES "CelestialObject" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SavedImage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "astronomyImageId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SavedImage_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "SavedImage_astronomyImageId_fkey" FOREIGN KEY ("astronomyImageId") REFERENCES "AstronomyImage" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExplorationHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "targetType" TEXT NOT NULL,
    "targetSlug" TEXT NOT NULL,
    "targetName" TEXT NOT NULL,
    "planetId" TEXT,
    "celestialObjectId" TEXT,
    "visitedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ExplorationHistory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ExplorationHistory_planetId_fkey" FOREIGN KEY ("planetId") REFERENCES "Planet" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "ExplorationHistory_celestialObjectId_fkey" FOREIGN KEY ("celestialObjectId") REFERENCES "CelestialObject" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SearchHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "query" TEXT NOT NULL,
    "filterType" TEXT,
    "resultCount" INTEGER NOT NULL DEFAULT 0,
    "searchedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SearchHistory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "Account_userId_idx" ON "Account"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE INDEX "Session_userId_idx" ON "Session"("userId");

-- CreateIndex
CREATE INDEX "Session_expires_idx" ON "Session"("expires");

-- CreateIndex
CREATE UNIQUE INDEX "UserPreference_userId_key" ON "UserPreference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Planet_slug_key" ON "Planet"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Planet_name_key" ON "Planet"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Planet_orderFromSun_key" ON "Planet"("orderFromSun");

-- CreateIndex
CREATE INDEX "Planet_orderFromSun_idx" ON "Planet"("orderFromSun");

-- CreateIndex
CREATE INDEX "Planet_category_idx" ON "Planet"("category");

-- CreateIndex
CREATE UNIQUE INDEX "CelestialObject_slug_key" ON "CelestialObject"("slug");

-- CreateIndex
CREATE INDEX "CelestialObject_objectType_idx" ON "CelestialObject"("objectType");

-- CreateIndex
CREATE INDEX "CelestialObject_parentPlanetId_idx" ON "CelestialObject"("parentPlanetId");

-- CreateIndex
CREATE INDEX "CelestialObject_name_idx" ON "CelestialObject"("name");

-- CreateIndex
CREATE UNIQUE INDEX "AstronomyImage_externalId_key" ON "AstronomyImage"("externalId");

-- CreateIndex
CREATE INDEX "AstronomyImage_source_captureDate_idx" ON "AstronomyImage"("source", "captureDate" DESC);

-- CreateIndex
CREATE INDEX "AstronomyImage_captureDate_idx" ON "AstronomyImage"("captureDate" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "AsteroidEvent_neoReferenceId_key" ON "AsteroidEvent"("neoReferenceId");

-- CreateIndex
CREATE INDEX "AsteroidEvent_closeApproachDate_idx" ON "AsteroidEvent"("closeApproachDate");

-- CreateIndex
CREATE INDEX "AsteroidEvent_isPotentiallyHazardous_idx" ON "AsteroidEvent"("isPotentiallyHazardous");

-- CreateIndex
CREATE INDEX "AsteroidEvent_name_idx" ON "AsteroidEvent"("name");

-- CreateIndex
CREATE INDEX "Favorite_userId_createdAt_idx" ON "Favorite"("userId", "createdAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "Favorite_userId_planetId_key" ON "Favorite"("userId", "planetId");

-- CreateIndex
CREATE UNIQUE INDEX "Favorite_userId_celestialObjectId_key" ON "Favorite"("userId", "celestialObjectId");

-- CreateIndex
CREATE INDEX "SavedImage_userId_createdAt_idx" ON "SavedImage"("userId", "createdAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "SavedImage_userId_astronomyImageId_key" ON "SavedImage"("userId", "astronomyImageId");

-- CreateIndex
CREATE INDEX "ExplorationHistory_userId_visitedAt_idx" ON "ExplorationHistory"("userId", "visitedAt" DESC);

-- CreateIndex
CREATE INDEX "ExplorationHistory_targetType_targetSlug_idx" ON "ExplorationHistory"("targetType", "targetSlug");

-- CreateIndex
CREATE INDEX "SearchHistory_userId_searchedAt_idx" ON "SearchHistory"("userId", "searchedAt" DESC);
