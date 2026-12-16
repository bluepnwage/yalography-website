"use client";

import { Calendar as ShadcnCalendar } from "@/components/ui/calendar";

// DayPicker selection props use a discriminated union; keep this loose for v8-style call sites.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CalendarProps = any;

export function Calendar(props: CalendarProps) {
  const { labelContentProps, className, ...rest } = props as {
    labelContentProps?: { className?: string };
    className?: string;
  };
  return <ShadcnCalendar className={labelContentProps?.className ?? className} {...rest} />;
}

Calendar.displayName = "Calendar";