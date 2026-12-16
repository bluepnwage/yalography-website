"use client";

import { Label } from "@/components/ui/label";
import { Switch as ShadcnSwitch } from "@/components/ui/switch";
import { cn } from "cn";

export type SwitchProps = Omit<React.ComponentProps<typeof ShadcnSwitch>, "size"> & {
  label?: string;
  size?: "sm" | "md" | "lg";
};

export function Switch({ label, id, className, size: _size, ...props }: SwitchProps) {
  const switchId = id ?? (typeof label === "string" ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <ShadcnSwitch id={switchId} {...props} />
      {label ? <Label htmlFor={switchId}>{label}</Label> : null}
    </div>
  );
}