"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { describe, FieldFrame, type FieldInfo } from "./field-frame";

export function SelectField({
  value,
  onChange,
  options,
  placeholder,
  disabled,
  ...info
}: FieldInfo & {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <FieldFrame {...info}>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger {...describe(info)} className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent position="popper">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldFrame>
  );
}
