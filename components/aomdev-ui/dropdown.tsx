"use client";

import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "cn";

export type DropdownContentProps = React.ComponentProps<typeof DropdownMenuContent> & {
  portalProps?: unknown;
  arrow?: boolean;
};

export type DropdownItemProps = React.ComponentProps<typeof DropdownMenuItem> & {
  icon?: React.ReactNode;
  rightSection?: React.ReactNode;
  color?: "error" | "warn" | "default" | null;
  textValue?: string;
  onSelect?: (event: Event) => void;
};

function DropdownItemComponent({
  icon,
  rightSection,
  color,
  className,
  children,
  onSelect,
  onClick,
  ...props
}: DropdownItemProps) {
  return (
    <DropdownMenuItem
      variant={color === "error" ? "destructive" : "default"}
      className={cn("gap-2", className)}
      onClick={(e) => {
        onClick?.(e);
        onSelect?.(e.nativeEvent);
      }}
      {...props}
    >
      {icon}
      <span className="flex-1">{children}</span>
      {rightSection}
    </DropdownMenuItem>
  );
}

function DropdownContent({ className, ...props }: DropdownContentProps) {
  return <DropdownMenuContent className={className} {...props} />;
}

function DropdownTrigger({
  asChild,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuTrigger> & { asChild?: boolean }) {
  if (asChild && React.isValidElement(children)) {
    return <DropdownMenuTrigger render={children} {...props} />;
  }
  return <DropdownMenuTrigger {...props}>{children}</DropdownMenuTrigger>;
}

function Dropdown(props: React.ComponentProps<typeof DropdownMenu>) {
  return <DropdownMenu {...props} />;
}

Dropdown.Item = DropdownItemComponent;
Dropdown.Content = DropdownContent;
Dropdown.Trigger = DropdownTrigger;
Dropdown.Label = DropdownMenuLabel;
Dropdown.Separator = DropdownMenuSeparator;

export { Dropdown };