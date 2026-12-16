"use client";

import { createElement, forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { titleStyles } from "./styles/title";

export type TitleProps = ComponentPropsWithRef<"h1"> & VariantProps<typeof titleStyles>;

export const Title = forwardRef<HTMLHeadingElement, TitleProps>(function Title(
  { order = 1, className, ...props },
  ref
) {
  const level = Math.min(Math.max(order ?? 1, 1), 6) as 1 | 2 | 3 | 4 | 5 | 6;
  return createElement(`h${level}`, {
    ref,
    className: titleStyles({ order: level, className }),
    ...props,
  });
});