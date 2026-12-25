"use client";

import { cn } from "@heroui/theme";
import { ComponentProps } from "react";

const FIELD_STYLE =
  "w-full rounded-lg border border-default-300 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary";

export interface Option {
  value: string | number;
  label: string;
}

const Label = ({ label, required }: { label: string; required?: boolean }) => (
  <span className="mb-1 block text-sm font-medium text-default-700">
    {label}
    {required && <span className="text-danger"> *</span>}
  </span>
);

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  /** Offered while typing; other values are accepted too. */
  suggestions?: string[];
};

export const TextField = ({
  label,
  suggestions,
  className,
  ...props
}: TextFieldProps) => {
  const listId = suggestions ? `${props.name}-suggestions` : undefined;

  return (
    <label className={cn("block", className)}>
      <Label label={label} required={props.required} />
      <input className={FIELD_STYLE} list={listId} {...props} />
      {suggestions && (
        <datalist id={listId}>
          {suggestions.map((value) => (
            <option key={value} value={value} />
          ))}
        </datalist>
      )}
    </label>
  );
};

export const TextAreaField = ({
  label,
  className,
  ...props
}: ComponentProps<"textarea"> & { label: string }) => (
  <label className={cn("block", className)}>
    <Label label={label} required={props.required} />
    <textarea className={FIELD_STYLE} rows={4} {...props} />
  </label>
);

export const SelectField = ({
  label,
  options,
  placeholder = "-- Chọn --",
  className,
  ...props
}: ComponentProps<"select"> & {
  label: string;
  options: Option[];
  placeholder?: string;
}) => (
  <label className={cn("block", className)}>
    <Label label={label} required={props.required} />
    <select className={FIELD_STYLE} {...props}>
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);
