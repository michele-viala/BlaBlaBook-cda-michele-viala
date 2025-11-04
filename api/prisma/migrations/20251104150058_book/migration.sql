/*
  Warnings:

  - A unique constraint covering the columns `[openLibraryId]` on the table `book` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `openLibraryId` to the `book` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "book" ADD COLUMN     "openLibraryId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "book_openLibraryId_key" ON "book"("openLibraryId");
