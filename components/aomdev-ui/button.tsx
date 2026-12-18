"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { IconLoader } from "@tabler/icons-react";
import { buttonStyles } from "./styles/button";

export type ButtonProps = VariantProps<typeof buttonStyles> &
  ComponentPropsWithRef<"button"> & {
    loading?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, fullWidth, loading, className, children, disabled, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled || loading}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...props}
    >
      {loading ? <IconLoader size={20} className="size-5 animate-spin" /> : children}
    </button>
  );
});