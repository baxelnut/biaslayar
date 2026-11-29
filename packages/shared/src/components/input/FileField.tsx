import type { InputHTMLAttributes } from "react";
// Style
import "./FileField.css";
// Components
import { Field } from "./Field";
// Utils
import { cx } from "@biaslayar/lib";

type FileFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value"
> & {
  label: string;
  hint?: string;
  error?: string;
};

export function FileField({
  label,
  hint,
  error,
  id,
  required,
  className,
  ...rest
}: FileFieldProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      {(control) => (
        <input
          type="file"
          className={cx("input", "file", className)}
          {...control}
          {...rest}
        />
      )}
    </Field>
  );
}
