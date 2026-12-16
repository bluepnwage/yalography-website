-- AlterTable
ALTER TABLE `bookings` ADD COLUMN `quote` INTEGER NULL, ADD COLUMN `completedAt` DATETIME(3) NULL;

-- CreateIndex
CREATE INDEX `bookings_completedAt_idx` ON `bookings`(`completedAt`);

-- Data migration
UPDATE `bookings` b JOIN `Orders` o ON o.bookingId = b.id
  SET b.quote = o.quote, b.completedAt = o.createdAt;

-- DropTable
DROP TABLE `Orders`;