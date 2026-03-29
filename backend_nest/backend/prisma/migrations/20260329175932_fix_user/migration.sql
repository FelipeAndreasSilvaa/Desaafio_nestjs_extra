/*
  Warnings:

  - You are about to drop the `Login` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[email]` on the table `Cadastro` will be added. If there are existing duplicate values, this will fail.
  - Made the column `password` on table `Cadastro` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `Cadastro` MODIFY `password` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `Login`;

-- CreateIndex
CREATE UNIQUE INDEX `Cadastro_email_key` ON `Cadastro`(`email`);
