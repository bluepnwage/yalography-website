import { StatCard } from "./stat-card";
import { getCompletedBookings } from "@/lib/admin-data";
import { Title, Skeleton } from "@aomdev/ui";

export async function StatCardContainer() {
  const bookings = await getCompletedBookings();

  const thisYearBookings = bookings.filter(booking => {
    const today = new Date();
    const bookingDate = new Date(booking.date);
    return bookingDate.getFullYear() === today.getFullYear();
  });

  const thisMonthBookings = bookings.filter(booking => {
    const today = new Date();
    const bookingDate = new Date(booking.date);
    return bookingDate.getMonth() === today.getMonth() && bookingDate.getFullYear() === today.getFullYear();
  });

  const lastMonth = bookings.filter(booking => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    const bookingDate = new Date(booking.date);
    return bookingDate.getMonth() === date.getMonth() && bookingDate.getFullYear() === date.getFullYear();
  });

  const lastYear = bookings.filter(booking => {
    const year = new Date();
    year.setFullYear(year.getFullYear() - 1);
    const bookingYear = new Date(booking.date);
    return bookingYear.getFullYear() === year.getFullYear();
  });
  return (
    <StatCard
      bookings={bookings}
      thisMonthBookings={thisMonthBookings}
      thisYearBookings={thisYearBookings}
      lastMonthBookings={lastMonth}
      lastYearBookings={lastYear}
    />
  );
}

export function StatCardLoading() {
  return (
    <div className=" mt-16">
      <div className="flex justify-between items-center mb-8">
        <Title order={2} className="font-heading font-medium">
          Overview
        </Title>
        <Skeleton className="h-10 w-[150px] rounded-sm" animate />
      </div>
      <div className="mt-6 grid grid-cols-4 gap-10">
        <div className="  border-t border-gray-200 dark:border-neutral-700 pt-6">
          <Skeleton rounded animate className="h-12 w-12 mb-4" />
          <Skeleton className="mb-4 h-3 w-32" rounded animate />
        </div>
        <div className="  border-t border-gray-200 dark:border-neutral-700 pt-6">
          <Skeleton rounded animate className="h-12 w-12 mb-4" />
          <Skeleton className="mb-4 h-3 w-32" rounded />
        </div>
        <div className="  border-t border-gray-200 dark:border-neutral-700 pt-6">
          <Skeleton rounded animate className="h-12 w-12 mb-4" />
          <Skeleton className="mb-4 h-3 w-32" rounded animate />
        </div>
        <div className="  border-t border-gray-200 dark:border-neutral-700 pt-6">
          <Skeleton rounded animate className="h-12 w-12 mb-4" />
          <Skeleton className="mb-4 h-3 w-32" rounded animate />
        </div>
      </div>
    </div>
  );
}