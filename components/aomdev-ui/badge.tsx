"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { badgeStyles } from "./styles/badge";

export type BadgeProps = ComponentPropsWithRef<"div"> & VariantProps<typeof badgeStyles>;

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(function Badge(
  { variant, color, size, fullWidth, className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      data-variant={variant ?? undefined}
      data-color={color ?? undefined}
      className={badgeStyles({ variant, color, size, fullWidth, className })}
      {...props}
    />
  );
});