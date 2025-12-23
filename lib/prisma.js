import "dotenv/config";
import pg from 'pg'; // Ensure pg is imported if using PrismaPg
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// ✅ FIX: Export the instance directly
export default prisma;