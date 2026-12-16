"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export type RadioProps = React.ComponentProps<typeof RadioGroup>;

export type RadioItem = React.ComponentProps<typeof RadioGroupItem> & {
  label?: string;
};

function RadioItemComponent({ label, id, ...props }: RadioItem) {
  const itemId = id ?? props.value;
  return (
    <div className="flex items-center gap-2">
      <RadioGroupItem id={itemId} {...props} />
      {label ? <Label htmlFor={itemId}>{label}</Label> : null}
    </div>
  );
}

function Radio(props: RadioProps) {
  return <RadioGroup {...props} />;
}

Radio.Item = RadioItemComponent;

export { Radio };