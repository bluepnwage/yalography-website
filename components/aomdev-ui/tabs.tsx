"use client";

import { Tabs as TabsRoot, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "cn";
import { cardStyles } from "./styles/card";
import type { VariantProps } from "cva";

export type TabsTriggerProps = React.ComponentProps<typeof TabsTrigger> & {
  customBg?: boolean;
};

export type TabsContentProps = React.ComponentProps<typeof TabsContent> &
  VariantProps<typeof cardStyles>;

function TabsListCompat(props: React.ComponentProps<typeof TabsList>) {
  return <TabsList {...props} />;
}

function TabsTriggerCompat({ customBg, className, ...props }: TabsTriggerProps) {
  return (
    <TabsTrigger
      className={cn(customBg && "data-[state=active]:bg-white dark:data-[state=active]:bg-neutral-800", className)}
      {...props}
    />
  );
}

function TabsContentCompat({ className, variant, noPadding, ...props }: TabsContentProps) {
  return (
    <TabsContent className={cn(cardStyles({ variant: variant ?? "filled", noPadding }), className)} {...props} />
  );
}

function Tabs(props: React.ComponentProps<typeof TabsRoot>) {
  return <TabsRoot {...props} />;
}

Tabs.Content = TabsContentCompat;
Tabs.List = TabsListCompat;
Tabs.Trigger = TabsTriggerCompat;

export { Tabs };