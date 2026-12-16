"use client";

import { forwardRef } from "react";
import type { ComponentPropsWithRef } from "react";
import { Label } from "@/components/ui/label";
import { Textarea as ShadcnTextarea } from "@/components/ui/textarea";

export type TextareaProps = ComponentPropsWithRef<"textarea"> & {
  label?: string;
  description?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, description, error, id, required, className, ...props },
  ref
) {
  const fieldId = id ?? props.name;

  return (
    <div className="w-full">
      {label ? (
        <Label htmlFor={fieldId}>
          {label}
          {required ? " *" : null}
        </Label>
      ) : null}
      <ShadcnTextarea ref={ref} id={fieldId} required={required} className={className} {...props} />
      {description ? <p className="mt-1 text-xs text-muted-foreground">{description}</p> : null}
      {error ? <p className="mt-1 text-xs text-error-600">{error}</p> : null}
    </div>
  );
});