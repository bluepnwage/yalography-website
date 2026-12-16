"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { VariantProps } from "cva";
import { cn } from "cn";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { inputStyles } from "./styles/input-wrapper";

export type TextInputProps = VariantProps<typeof inputStyles> &
  Omit<ComponentPropsWithRef<"input">, "size"> & {
    label?: string;
    icon?: React.ReactNode;
    description?: string;
    error?: string;
  };

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, icon, description, error, id, required, size, className, ...props },
  ref
) {
  const inputId = id ?? props.name;

  return (
    <div className="w-full">
      {label ? (
        <Label htmlFor={inputId} className={label === "" ? "sr-only" : undefined}>
          {label}
          {required ? " *" : null}
        </Label>
      ) : null}
      <div
        data-error={error ? true : undefined}
        className={inputStyles({
          size,
          className: cn("flex items-center gap-2 px-2 bg-white dark:bg-neutral-900", className),
        })}
      >
        {icon ? <span className="shrink-0 text-muted-foreground">{icon}</span> : null}
        <Input
          ref={ref}
          id={inputId}
          required={required}
          className="h-auto flex-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          {...props}
        />
      </div>
      {description ? <p className="mt-1 text-xs text-muted-foreground">{description}</p> : null}
      {error ? <p className="mt-1 text-xs text-error-600">{error}</p> : null}
    </div>
  );
});