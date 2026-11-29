import { useCallback, useState } from "react";

export type FormErrors = Record<string, string>;

export function useFormDraft<V extends object>(
  initial: V,
  validateFn: (values: V) => FormErrors,
) {
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<FormErrors>({});

  const clearError = useCallback((key: string) => {
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }, []);

  const setField = useCallback(
    <K extends keyof V>(key: K, value: V[K]) => {
      setValues((current) => ({ ...current, [key]: value }));
      clearError(String(key));
    },
    [clearError],
  );

  const patch = useCallback(
    (partial: Partial<V>) => {
      setValues((current) => ({ ...current, ...partial }));
      for (const key of Object.keys(partial)) clearError(key);
    },
    [clearError],
  );

  const setError = useCallback((key: string, message: string) => {
    setErrors((current) => ({ ...current, [key]: message }));
  }, []);

  const validate = useCallback(() => {
    const found = validateFn(values);
    setErrors(found);
    return Object.keys(found).length === 0;
  }, [validateFn, values]);

  return { values, errors, setField, patch, setError, clearError, validate };
}
