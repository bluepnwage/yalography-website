"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { actionIconStyles } from "./styles/action-icon";

export type ActionIconProps = ComponentPropsWithRef<"button"> & VariantProps<typeof actionIconStyles>;

export const ActionIcon = forwardRef<HTMLButtonElement, ActionIconProps>(function ActionIcon(
  { color, variant, size, className, type = "button", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      data-color={color ?? undefined}
      className={actionIconStyles({ color, variant, size, className })}
      {...props}
    />
  );
});