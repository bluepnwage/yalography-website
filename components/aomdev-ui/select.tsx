"use client";

import * as React from "react";
import {
  Select as SelectRoot,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import { cn } from "cn";

export type SelectProps = Omit<React.ComponentProps<typeof SelectRoot>, "onValueChange"> & {
  items?: { value: string; label: string }[];
  placeholder?: string;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
  triggerProps?: React.ComponentProps<typeof SelectTrigger>;
  contentProps?: React.ComponentProps<typeof SelectContent>;
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

function SelectComponent({
  items,
  placeholder,
  fullWidth,
  size = "md",
  triggerProps,
  contentProps,
  children,
  value,
  defaultValue,
  onValueChange,
  name,
  ...props
}: SelectProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const current = value !== undefined && value !== null ? value : internal;

  return (
    <div className={fullWidth ? "w-full" : undefined}>
      {name ? <input type="hidden" name={name} value={String(current ?? "")} readOnly /> : null}
      <SelectRoot
        value={current === "" ? null : current}
        onValueChange={(next) => {
          const v = String(next ?? "");
          if (value === undefined) setInternal(v);
          onValueChange?.(v);
        }}
        {...props}
      >
        <SelectTrigger
          size={size === "sm" ? "sm" : "default"}
          className={cn(fullWidth && "w-full", triggerProps?.className)}
          {...triggerProps}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent {...contentProps}>
          {items
            ? items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))
            : children}
        </SelectContent>
      </SelectRoot>
    </div>
  );
}

function SelectGroupComponent({
  label,
  children,
  ...props
}: React.ComponentProps<typeof SelectGroup> & { label: string }) {
  return (
    <SelectGroup {...props}>
      <SelectLabel>{label}</SelectLabel>
      {children}
    </SelectGroup>
  );
}

export const Select = Object.assign(SelectComponent, {
  Group: SelectGroupComponent,
  Item: SelectItem,
});