"use client";
import { Command, ScrollArea } from "@aomdev/ui";
import { useEffect } from "react";
import { useHotkeys } from "@mantine/hooks";
import {
  IconClipboardData,
  IconPlus,
  IconSearch,
  IconHome,
  IconChevronRight,
  IconChevronUp
} from "@tabler/icons-react";
import { BookingDialog } from "./bookings-dialog";
import { inputStyles } from "@aomdev/ui/src/input-wrapper/styles";
import { ActionIcon } from "@aomdev/ui";
import { IconSun, IconMoonStars } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { Badge } from "@aomdev/ui";
import { useCommand } from "./command-provider";
import type { Actions } from "./command-reducer";

import type { SerializedBooking } from "@/lib/prisma";
import type { Dispatch } from "react";

type PropTypes = {
  bookings: SerializedBooking[];
};

export function AdminCommand({ bookings }: PropTypes) {
  const { dispatch, state } = useCommand();
  const { theme, setTheme } = useTheme();
  useHotkeys([["ctrl+k", () => dispatch({ payload: "command", type: "dialog" })]]);
  useEffect(() => {
    const onBackspace = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "/") {
        e.preventDefault();
        dispatch({ type: "page", payload: "home" });
      }
    };
    window.addEventListener("keydown", onBackspace);
    return () => {
      window.removeEventListener("keydown", onBackspace);
    };
  }, []);

  return (
    <>
      <div className="flex max-xl:flex-col items-center gap-2">
        <button
          onClick={() => dispatch({ type: "dialog", payload: "command" })}
          className={inputStyles({
            className: "basis-3/4 grow flex justify-between items-center px-2",
            size: "sm"
          })}
        >
          <span>
            <IconSearch size={16} className="inline-block mr-2" />
            Search...
          </span>
          <kbd className="text-xs hidden bg-neutral-200/30 dark:bg-neutral-600/30 ring-1 ring-neutral-100 dark:ring-neutral-700 xl:inline-block ml-6 p-[1px] rounded-sm">
            Ctrl K
          </kbd>
        </button>
        <ActionIcon
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          size={"lg"}
          className="rounded"
        >
          <IconMoonStars size={"75%"} className="hidden dark:inline-block" />
          <IconSun size={"75%"} className="dark:hidden inline-block" />
        </ActionIcon>
      </div>
      <BookingDialog
        open={state.dialog === "bookings"}
        onOpenChange={payload => dispatch({ payload: payload ? "bookings" : "", type: "dialog" })}
      />
      <Command
        key={state.page}
        open={state.dialog === "command"}
        onOpenChange={payload => dispatch({ payload: payload ? "command" : "", type: "dialog" })}
        contentProps={{ className: "w-2/4 relative pb-6", blur: true }}
      >
        <Command.Input />
        <div className=" flex justify-between px-4 mb-2">
          <div className="flex text-sm gap-4 items-center text-gray-500 dark:text-gray-200">
            <div>
              <IconHome size={14} className="dark:text-gray-200 hover:stroke-primary-300" />
            </div>
            {state.page !== "home" && (
              <>
                <IconChevronRight size={14} className="dark:text-gray-200" />
                <div className=" dark:text-gray-200 hover:text-primary-300 capitalize">{state.page}</div>
              </>
            )}
          </div>
        </div>
        <Command.List key={state.page}>
          <ScrollArea style={{ height: "50vh" }} key={state.page}>
            {state.page === "home" && <CommandHome dispatch={dispatch} />}
            {state.page === "bookings" && <CommandBookings bookings={bookings} />}
          </ScrollArea>
          <div
            className={`absolute bg-white dark:bg-neutral-800 px-4 text-sm dark:text-gray-300 text-gray-500 flex items-center justify-between bottom-0 left-0 
        h-10 border-t w-full border-t-neutral-100 dark:border-t-neutral-700`}
          >
            <div className="flex gap-6 items-center">
              <span className="flex items-center gap-2">
                <span className="flex items-center gap-1">
                  <kbd className="text-xs bg-neutral-200/30 ring-1 ring-neutral-100 dark:bg-neutral-600/30 dark:ring-neutral-700 inline-block  p-[1px] rounded-sm">
                    <IconChevronUp size={16} />
                  </kbd>
                  <kbd className="text-xs rotate-180 bg-neutral-200/30 ring-1 ring-neutral-100 dark:bg-neutral-600/30 dark:ring-neutral-700 inline-block  p-[1px] rounded-sm">
                    <IconChevronUp size={16} />
                  </kbd>
                </span>
                <span className="font-medium ">Navigate</span>
              </span>
              <span className="flex items-center gap-2">
                <kbd className="text-sm bg-neutral-200/30 ring-1 ring-neutral-100 dark:bg-neutral-600/30 dark:ring-neutral-700 inline-block  p-[1px] rounded-sm">
                  esc
                </kbd>
                <span className="font-medium ">Close</span>
              </span>
              <span>
                <kbd className="text-xs bg-neutral-200/30 ring-1 ring-neutral-100 dark:bg-neutral-600/30 dark:ring-neutral-700 inline-block  p-[1px] rounded-sm">
                  CTRL /
                </kbd>{" "}
                <span className="font-medium">Back </span>
              </span>
            </div>
          </div>
        </Command.List>
      </Command>
    </>
  );
}

function CommandHome({ dispatch }: { dispatch: Dispatch<Actions> }) {
  return (
    <>
      <Command.Group heading="Bookings">
        <Command.Item onSelect={() => dispatch({ payload: "bookings", type: "page" })}>
          <IconClipboardData size={18} className="inline-block mr-2 text-gray-600 dark:text-gray-300" />{" "}
          Search Bookings...
        </Command.Item>
        <Command.Item onSelect={() => dispatch({ type: "dialog", payload: "bookings" })}>
          {" "}
          <IconPlus size={18} className="inline-block mr-2 text-gray-600 dark:text-gray-300" /> Create
          Booking...
        </Command.Item>
      </Command.Group>
    </>
  );
}

function CommandBookings({ bookings }: { bookings: PropTypes["bookings"] }) {
  const { onSelect } = useCommand();
  return (
    <Command.Group>
      {bookings.map(booking => {
        return (
          <Command.Item onSelect={() => onSelect(`bookings/${booking.id}`)} key={booking.id}>
            <div className="flex items-center justify-between">
              <div>
                <span className="capitalize">{booking.type}</span>
                <span className="block text-gray-200">
                  {booking.firstName} {booking.lastName} - {booking.date}
                </span>
              </div>
              <Badge variant={"status"} color={booking.status === "approved" ? "success" : "warn"}>
                {booking.status}
              </Badge>
            </div>
          </Command.Item>
        );
      })}
    </Command.Group>
  );
}