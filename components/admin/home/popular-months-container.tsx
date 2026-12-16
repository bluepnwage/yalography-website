import prisma from "@/lib/prisma";
import { BarChartExample } from "./popular-months";
import { Skeleton } from "@aomdev/ui";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
] as const;

function createMonth(month: string) {
  return {
    month,
    max: 0,
    avg: 0,
    sum: 0,
    count: 0
  };
}

type MonthBucket = ReturnType<typeof createMonth>;

async function getCompletedRevenueRows() {
  return prisma.bookings.findMany({
    where: { status: "completed", quote: { not: null } },
    select: { date: true, quote: true }
  });
}

const groupMonths = async () => {
  const rows = await getCompletedRevenueRows();

  const month: Record<string, MonthBucket> = Object.fromEntries(
    MONTH_NAMES.map(name => [name.toLowerCase(), createMonth(name)])
  );

  for (const row of rows) {
    const quoteCents = row.quote ?? 0;
    const dollars = quoteCents / 100;
    const key = MONTH_NAMES[row.date.getMonth()].toLowerCase();
    const bucket = month[key];
    bucket.count += 1;
    bucket.sum = Math.round(bucket.sum + dollars);
    bucket.max = Math.round(Math.max(bucket.max, dollars));
  }

  for (const bucket of Object.values(month)) {
    if (bucket.count > 0) {
      bucket.avg = Math.round(bucket.sum / bucket.count);
    }
  }

  return Object.values(month);
};

const groupYears = async () => {
  const rows = await getCompletedRevenueRows();

  const yearMap = new Map<
    number,
    { year: number; count: number; sum: number; max: number; avg: number }
  >();

  for (const row of rows) {
    const quoteCents = row.quote ?? 0;
    const dollars = quoteCents / 100;
    const year = row.date.getFullYear();
    const existing = yearMap.get(year) ?? { year, count: 0, sum: 0, max: 0, avg: 0 };
    existing.count += 1;
    existing.sum = Math.round(existing.sum + dollars);
    existing.max = Math.round(Math.max(existing.max, dollars));
    yearMap.set(year, existing);
  }

  return Array.from(yearMap.values()).map(stat => ({
    year: stat.year,
    count: stat.count,
    sum: stat.sum,
    max: stat.max,
    avg: stat.count > 0 ? Math.round(stat.sum / stat.count) : 0
  }));
};

export type ChartMonthsData = Awaited<ReturnType<typeof groupMonths>>;
export type ChartYearsData = Awaited<ReturnType<typeof groupYears>>;

export async function PopularMonthsContainer() {
  const monthPromise = groupMonths();
  const yearPromise = groupYears();
  const [months, years] = await Promise.all([monthPromise, yearPromise]);
  return <BarChartExample months={months} years={years} />;
}

export function BarChartLoading() {
  return (
    <>
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-64" rounded animate />
        <Skeleton className="h-5 w-24" rounded animate />
      </div>
    </>
  );
}