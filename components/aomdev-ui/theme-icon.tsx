"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { themeIconStyles } from "./styles/theme-icon";

export type ThemeIconProps = ComponentPropsWithRef<"div"> & VariantProps<typeof themeIconStyles>;

export const ThemeIcon = forwardRef<HTMLDivElement, ThemeIconProps>(function ThemeIcon(
  { color, variant, size, radius, className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      data-color={color ?? undefined}
      className={themeIconStyles({ color, variant, size, radius, className })}
      {...props}
    />
  );
});