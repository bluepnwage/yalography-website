import { cache } from "react";
import prisma from "./prisma";
import { serializeBooking } from "./prisma";

export const getBookings = cache(async () => {
  const bookings = await prisma.bookings.findMany({
    where: { OR: [{ status: "approved" }, { status: "pending" }] }
  });
  return bookings.map(serializeBooking);
});

export const getCompletedBookings = cache(async () => {
  const bookings = await prisma.bookings.findMany({
    where: { status: "completed" },
    orderBy: { completedAt: "desc" }
  });
  return bookings.map(serializeBooking);
});

export const getRescheduled = async () => {
  const bookings = await prisma.bookings.findMany({ where: { status: "rescheduled" } });
  return bookings.map(serializeBooking);
};