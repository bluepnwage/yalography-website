import { PrismaClient } from '@prisma/client';
import type { Bookings, Orders } from '@prisma/client';

declare global {
  var prisma: PrismaClient | undefined;
}

const prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV === 'development') global.prisma = prisma;

export default prisma;

export type SerializedBooking = Omit<Bookings, 'date'> & { date: string };
export type SerializedOrder = Omit<Orders, 'createdAt'> & { createdAt: string };