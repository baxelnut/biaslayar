import { useState, type InputHTMLAttributes } from "react";
// Style
import "./TextField.css";
// Components
import { Field, PasswordToggle } from "@biaslayar/components";
// Utils
import { cx } from "@biaslayar/lib";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export function TextField({
  label,
  hint,
  error,
  id,
  required,
  className,
  type = "text",
  ...rest
}: TextFieldProps) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      {(control) => (
        <div className="input-wrap">
          <input
            className={cx("input", isPassword && "has-toggle", className)}
            type={isPassword && visible ? "text" : type}
            required={required}
            {...control}
            {...rest}
          />
          {isPassword && (
            <PasswordToggle
              visible={visible}
              onToggle={() => setVisible((value) => !value)}
            />
          )}
        </div>
      )}
    </Field>
  );
}
