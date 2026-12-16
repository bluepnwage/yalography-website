"use client";

import * as React from "react";
import { Popover as PopoverRoot, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type TriggerProps = React.ComponentProps<typeof PopoverTrigger> & {
  asChild?: boolean;
};

function PopoverTriggerCompat({ asChild, children, ...props }: TriggerProps) {
  if (asChild && React.isValidElement(children)) {
    return <PopoverTrigger render={children} {...props} />;
  }
  return <PopoverTrigger {...props}>{children}</PopoverTrigger>;
}

function PopoverContentCompat({
  portalProps: _portalProps,
  className,
  ...props
}: React.ComponentProps<typeof PopoverContent> & { portalProps?: unknown }) {
  return <PopoverContent className={className} {...props} />;
}

function Popover(props: React.ComponentProps<typeof PopoverRoot>) {
  return <PopoverRoot {...props} />;
}

Popover.Content = PopoverContentCompat;
Popover.Trigger = PopoverTriggerCompat;
Popover.Close = PopoverTrigger;

export { Popover };