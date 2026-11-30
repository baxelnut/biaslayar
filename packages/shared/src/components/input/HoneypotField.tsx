// Style
import "./HoneypotField.css";

type HoneypotFieldProps = {
  name?: string;
  value: string;
  onChange: (value: string) => void;
};

export function HoneypotField({
  name = "website",
  value,
  onChange,
}: HoneypotFieldProps) {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Jangan diisi
        <input
          type="text"
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
    </div>
  );
}
