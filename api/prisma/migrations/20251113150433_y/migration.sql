/*
  Warnings:

  - Made the column `status` on table `UsersToBooks` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "UsersToBooks" ALTER COLUMN "status" SET NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'toRead';
