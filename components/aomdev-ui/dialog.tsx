"use client";

import * as React from "react";
import {
  Dialog as DialogRoot,
  DialogClose as ShadcnDialogClose,
  DialogContent as ShadcnDialogContent,
  DialogDescription,
  DialogTitle as ShadcnDialogTitle,
  DialogTrigger as ShadcnDialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "cn";
import { buttonStyles } from "./styles/button";
import { cardStyles } from "./styles/card";
import type { VariantProps } from "cva";

export type DialogProps = Omit<React.ComponentProps<typeof DialogRoot>, "onOpenChange" | "children"> & {
  children?: React.ReactNode;
  onOpenChange?: (open: boolean) => void;
};
export type DialogContentProps = React.ComponentProps<typeof ShadcnDialogContent> & {
  blur?: boolean;
  noPadding?: boolean;
  portalProps?: unknown;
  asChild?: boolean;
};
export type DialogCloseProps = React.ComponentProps<typeof ShadcnDialogClose>;
export type DialogTriggerProps = VariantProps<typeof buttonStyles> &
  React.ComponentProps<typeof ShadcnDialogTrigger>;

function DialogTitle(props: React.ComponentProps<typeof ShadcnDialogTitle>) {
  return <ShadcnDialogTitle {...props} />;
}

function DialogClose({ className, ...props }: DialogCloseProps) {
  return (
    <ShadcnDialogClose
      className={cn(buttonStyles({ variant: "neutral", size: "sm" }), className)}
      {...props}
    />
  );
}

function DialogTrigger({
  variant,
  size,
  fullWidth,
  className,
  children,
  ...props
}: DialogTriggerProps) {
  return (
    <ShadcnDialogTrigger
      className={buttonStyles({ variant: variant ?? "primary", size, fullWidth, className })}
      {...props}
    >
      {children}
    </ShadcnDialogTrigger>
  );
}

function DialogContent({
  blur,
  noPadding,
  className,
  children,
  showCloseButton = false,
  asChild,
  ...props
}: DialogContentProps) {
  return (
    <ShadcnDialogContent
      showCloseButton={showCloseButton}
      className={cn(
        cardStyles({ variant: "filled", noPadding: noPadding ?? false }),
        blur && "[&+[data-slot=dialog-overlay]]:backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {children}
    </ShadcnDialogContent>
  );
}

function Dialog({ onOpenChange, ...props }: DialogProps) {
  return (
    <DialogRoot
      onOpenChange={(open, eventDetails) => {
        (onOpenChange as ((open: boolean, details?: unknown) => void) | undefined)?.(open, eventDetails);
      }}
      {...props}
    />
  );
}

Dialog.Trigger = DialogTrigger;
Dialog.Content = DialogContent;
Dialog.Close = DialogClose;
Dialog.Title = DialogTitle;
Dialog.Description = DialogDescription;

export { Dialog };