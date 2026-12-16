"use server";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createBooking(formData: FormData, date: Date, features: string) {
  const form = Object.fromEntries(formData);
  const data = {
    firstName: form.first_name.toString(),
    lastName: form.last_name.toString(),
    email: form.email.toString(),
    phone: form.phone.toString(),
    time: form.time.toString(),
    description: form?.description.toString()! || null,
    date: date!,
    type: form.shoot_type.toString(),
    environment: form.environment.toString() === "inside",
    features
  };
  const booking = await prisma.bookings.create({ data });

  redirect(`/admin/bookings/${booking.id}`);
}