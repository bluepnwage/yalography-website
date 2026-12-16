import { getBookings } from "@/lib/admin-data";
import { AdminCommand } from "./command";

export async function AdminCommandContainer() {
  const bookings = await getBookings();
  return <AdminCommand bookings={bookings} />;
}