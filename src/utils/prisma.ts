/**
 * Prisma Client Utility
 *
 * This module provides a configured Prisma client instance for interacting with the database.
 * It exports a single instance of the Prisma client for use throughout the application.
 */
import { PrismaClient } from '@prisma/client';

/**
 * Configured Prisma client instance for interacting with the database.
 * @type {PrismaClient}
 */
const prisma = new PrismaClient();

/**
 * Exported Prisma client instance for use throughout the application.
 * @type {PrismaClient}
 */
export default prisma;