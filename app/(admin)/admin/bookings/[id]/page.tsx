import { notFound } from "next/navigation";
import { Booking } from "./booking";
import { Order } from "./order";

export default async function BookingPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const query = await searchParams;
  if (!id) notFound();
  const completed = Array.isArray(query.completed) ? query.completed[0] : query.completed;
  return <>{!completed ? <Booking id={id} /> : <Order id={id} />}</>;
}
