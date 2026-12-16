import { PrismaClient } from '@prisma/client';
import type { Bookings } from '@prisma/client';
import { formatDate } from '@/util/formate-date';

declare global {
  var prisma: PrismaClient | undefined;
}

const prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV === 'development') global.prisma = prisma;

export default prisma;

export type SerializedBooking = Omit<Bookings, 'date' | 'completedAt'> & {
  date: string;
  completedAt: string | null;
};

export function serializeBooking(booking: Bookings): SerializedBooking {
  return {
    ...booking,
    date: formatDate(booking.date),
    completedAt: booking.completedAt ? formatDate(booking.completedAt) : null,
  };
}