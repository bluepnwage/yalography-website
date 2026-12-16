"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { cardStyles } from "./styles/card";

export type CardProps = ComponentPropsWithRef<"div"> & VariantProps<typeof cardStyles>;

const CardRoot = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant, noPadding, shadow, className, ...props },
  ref
) {
  return <div ref={ref} className={cardStyles({ variant, noPadding, shadow, className })} {...props} />;
});

function CardSection({
  className,
  inheritPadding,
  ...props
}: ComponentPropsWithRef<"div"> & { inheritPadding?: boolean }) {
  return (
    <div
      className={cardStyles({
        variant: "filled",
        noPadding: true,
        className: inheritPadding ? className : `border-t border-neutral-100 dark:border-neutral-700 p-4 ${className ?? ""}`,
      })}
      {...props}
    />
  );
}

export const Card = Object.assign(CardRoot, { Section: CardSection });