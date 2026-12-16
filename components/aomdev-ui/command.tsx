"use client";

import * as React from "react";
import {
  Command as CommandPrimitive,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "cn";

type CommandRootProps = {
  commandProps?: React.ComponentProps<typeof CommandPrimitive>;
  contentProps?: React.ComponentProps<typeof DialogContent> & { blur?: boolean };
  children?: React.ReactNode;
} & React.ComponentProps<typeof Dialog>;

function CommandSeperator() {
  return <CommandSeparator />;
}

function Command({ children, contentProps, commandProps, onOpenChange, ...dialogProps }: CommandRootProps) {
  const { className, blur: _blur, ...contentRest } = contentProps ?? {};
  return (
    <Dialog
      onOpenChange={(open) => {
        (onOpenChange as ((open: boolean) => void) | undefined)?.(open);
      }}
      {...dialogProps}
    >
      <DialogContent showCloseButton={false} className={cn("overflow-hidden p-0", className)} {...contentRest}>
        <CommandPrimitive className="rounded-lg border-0 shadow-none" {...commandProps}>
          {children}
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  );
}

Command.Item = CommandItem;
Command.Seperator = CommandSeperator;
Command.Group = CommandGroup;
Command.List = CommandList;
Command.Input = CommandInput;
Command.Empty = CommandEmpty;

export { Command };