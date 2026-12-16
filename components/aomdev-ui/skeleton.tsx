"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { skeletonStyles } from "./styles/skeleton";

export type SkeletonProps = ComponentPropsWithRef<"div"> &
  VariantProps<typeof skeletonStyles> & {
    animate?: boolean;
    rounded?: boolean;
  };

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { animate = true, rounded = false, className, ...props },
  ref
) {
  return (
    <div ref={ref} className={skeletonStyles({ animate, rounded, className })} {...props} />
  );
});