/* oxlint-disable jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus, jsx-a11y/prefer-tag-over-role, jsx-a11y/no-noninteractive-element-to-interactive-role */
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, SelectHTMLAttributes } from "react";
// Style
import "./SelectField.css";
// Components
import { Field, type FieldControlProps } from "@biaslayar/components";
// Utils
import { cx } from "@biaslayar/lib";

type SelectOptionItem = { value: string; label: string };

type SelectFieldProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "children"
> & {
  label: string;
  hint?: string;
  error?: string;
  options: ReadonlyArray<string | SelectOptionItem>;
  placeholder?: string;
};

type SelectControlProps = {
  control: FieldControlProps;
  label: string;
  items: ReadonlyArray<SelectOptionItem>;
  placeholder?: string;
  value?: SelectHTMLAttributes<HTMLSelectElement>["value"];
  defaultValue?: SelectHTMLAttributes<HTMLSelectElement>["defaultValue"];
  disabled?: boolean;
  name?: string;
  className?: string;
  onChange?: SelectHTMLAttributes<HTMLSelectElement>["onChange"];
};

function SelectControl({
  control,
  label,
  items,
  placeholder,
  value,
  defaultValue,
  disabled,
  name,
  className,
  onChange,
}: SelectControlProps) {
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const nativeRef = useRef<HTMLSelectElement>(null);
  const typed = useRef({ text: "", timer: 0 });
  const [inner, setInner] = useState(
    defaultValue === undefined ? "" : String(defaultValue),
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [upward, setUpward] = useState(false);

  const current = value === undefined ? inner : String(value);
  const selectedIndex = items.findIndex((item) => item.value === current);
  const selected = selectedIndex >= 0 ? items[selectedIndex] : undefined;

  const openList = useCallback(() => {
    if (disabled) return;
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setUpward(below < 280 && rect.top > below);
    }
    setActive(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }, [disabled, selectedIndex]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    const option = list?.children[active] as HTMLElement | undefined;
    if (!list || !option) return;

    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  }, [open, active]);

  useEffect(() => {
    const state = typed.current;
    return () => window.clearTimeout(state.timer);
  }, []);

  function choose(index: number) {
    const item = items[index];
    setOpen(false);
    triggerRef.current?.focus();
    if (!item || item.value === current) return;

    if (value === undefined) setInner(item.value);

    const native = nativeRef.current;
    if (!native) return;
    Object.getOwnPropertyDescriptor(
      HTMLSelectElement.prototype,
      "value",
    )?.set?.call(native, item.value);
    native.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function move(next: number) {
    setActive(Math.min(items.length - 1, Math.max(0, next)));
  }

  function searchByTyping(key: string) {
    const state = typed.current;
    window.clearTimeout(state.timer);
    state.text += key.toLowerCase();
    state.timer = window.setTimeout(() => {
      state.text = "";
    }, 700);

    const from = open ? active : Math.max(0, selectedIndex);
    const start = state.text.length === 1 ? from + 1 : from;

    for (let step = 0; step < items.length; step += 1) {
      const index = (start + step) % items.length;
      if (items[index].label.toLowerCase().startsWith(state.text)) {
        if (!open) openList();
        setActive(index);
        return;
      }
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (open) move(active + 1);
        else openList();
        break;
      case "ArrowUp":
        event.preventDefault();
        if (open) move(active - 1);
        else openList();
        break;
      case "Home":
        if (open) {
          event.preventDefault();
          move(0);
        }
        break;
      case "End":
        if (open) {
          event.preventDefault();
          move(items.length - 1);
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) choose(active);
        else openList();
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        )
          searchByTyping(event.key);
    }
  }

  return (
    <div ref={wrapRef} className={cx("select", open && "open")}>
      <select
        ref={nativeRef}
        hidden
        tabIndex={-1}
        aria-hidden="true"
        name={name}
        value={current}
        disabled={disabled}
        onChange={(event) => onChange?.(event)}
      >
        {!items.some((item) => item.value === "") && (
          <option value="">{placeholder ?? "Pilih"}</option>
        )}
        {items.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        className={cx("input", "select__trigger", className)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && items[active] ? `${listId}-${active}` : undefined
        }
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        onKeyUp={(event) => {
          if (event.key === " ") event.preventDefault();
        }}
        {...control}
      >
        <span className={cx("select__value", !selected && "placeholder")}>
          {selected ? selected.label : (placeholder ?? "Pilih")}
        </span>
        <span className="select__chevron" aria-hidden="true" />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          className={cx("select__list", upward && "up")}
          onMouseDown={(event) => event.preventDefault()}
        >
          {items.length === 0 && (
            <li role="presentation" className="select__empty">
              Tidak ada pilihan
            </li>
          )}
          {items.map((item, index) => (
            <li
              key={item.value}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={item.value === current}
              data-active={index === active}
              className="select__option"
              onClick={() => choose(index)}
              onPointerMove={() => setActive(index)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SelectField({
  label,
  hint,
  error,
  id,
  required,
  className,
  options,
  placeholder,
  value,
  defaultValue,
  disabled,
  name,
  onChange,
}: SelectFieldProps) {
  const items = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      {(control) => (
        <SelectControl
          control={control}
          label={label}
          items={items}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          name={name}
          className={className}
          onChange={onChange}
        />
      )}
    </Field>
  );
}
