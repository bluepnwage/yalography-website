"use client";

import { ScrollArea as ShadcnScrollArea } from "@/components/ui/scroll-area";

export type ScrollAreaProps = React.ComponentProps<typeof ShadcnScrollArea> & {
  type?: string;
};

export function ScrollArea({ type: _type, ...props }: ScrollAreaProps) {
  return <ShadcnScrollArea {...props} />;
}