/*
  Warnings:

  - You are about to drop the column `firstname` on the `author` table. All the data in the column will be lost.
  - You are about to drop the column `lastname` on the `author` table. All the data in the column will be lost.
  - You are about to drop the column `openLibraryId` on the `author` table. All the data in the column will be lost.
  - You are about to drop the column `coverId` on the `book` table. All the data in the column will be lost.
  - You are about to drop the column `isbn` on the `book` table. All the data in the column will be lost.
  - You are about to drop the column `openLibraryId` on the `book` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[coverUrl]` on the table `book` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[googleId]` on the table `book` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `name` to the `author` table without a default value. This is not possible if the table is not empty.
  - Added the required column `googleId` to the `book` table without a default value. This is not possible if the table is not empty.
  - Added the required column `language` to the `book` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."author_openLibraryId_key";

-- DropIndex
DROP INDEX "public"."book_coverId_key";

-- DropIndex
DROP INDEX "public"."book_isbn_key";

-- DropIndex
DROP INDEX "public"."book_openLibraryId_key";

-- AlterTable
ALTER TABLE "author" DROP COLUMN "firstname",
DROP COLUMN "lastname",
DROP COLUMN "openLibraryId",
ADD COLUMN     "name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "book" DROP COLUMN "coverId",
DROP COLUMN "isbn",
DROP COLUMN "openLibraryId",
ADD COLUMN     "coverUrl" TEXT,
ADD COLUMN     "googleId" TEXT NOT NULL,
ADD COLUMN     "googleRating" DOUBLE PRECISION,
ADD COLUMN     "language" TEXT NOT NULL,
ALTER COLUMN "publishDate" SET DATA TYPE TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "book_coverUrl_key" ON "book"("coverUrl");

-- CreateIndex
CREATE UNIQUE INDEX "book_googleId_key" ON "book"("googleId");
