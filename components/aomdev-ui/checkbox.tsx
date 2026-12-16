"use client";

import { forwardRef } from "react";
import { Checkbox as ShadcnCheckbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "cn";

type CheckboxProps = React.ComponentProps<typeof ShadcnCheckbox> & {
  label?: string;
};

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { label, id, className, ...props },
  ref
) {
  const checkboxId = id ?? props.name;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <ShadcnCheckbox ref={ref} id={checkboxId} {...props} />
      {label ? <Label htmlFor={checkboxId}>{label}</Label> : null}
    </div>
  );
});