import { useCallback, useRef, useState } from "react";
// Utils
import { slugify, validateNewsForm } from "@/lib";
import type { NewsFormErrorKey, NewsFormErrors, NewsFormValues } from "@/lib";

export function useNewsDraft(initial: NewsFormValues, autoSlug: boolean) {
  const [values, setValues] = useState<NewsFormValues>(initial);
  const [errors, setErrors] = useState<NewsFormErrors>({});
  const slugTouched = useRef(!autoSlug);

  const clearError = useCallback((key: string) => {
    setErrors((current) => {
      if (!(key in current)) return current;
      const next: Record<string, string | undefined> = { ...current };
      delete next[key];
      return next as NewsFormErrors;
    });
  }, []);

  const setField = useCallback(
    <K extends keyof NewsFormValues>(key: K, value: NewsFormValues[K]) => {
      if (key === "slug") slugTouched.current = true;
      setValues((current) => {
        const next = { ...current };
        next[key] = value;
        if (key === "title" && !slugTouched.current)
          next.slug = slugify(String(value));
        return next;
      });
      clearError(key);
      if (key === "title" && !slugTouched.current) clearError("slug");
    },
    [clearError],
  );

  const patch = useCallback(
    (partial: Partial<NewsFormValues>) => {
      setValues((current) => ({ ...current, ...partial }));
      if ("coverFile" in partial) clearError("coverFile");
    },
    [clearError],
  );

  const setError = useCallback((key: NewsFormErrorKey, message: string) => {
    setErrors((current) => ({ ...current, [key]: message }));
  }, []);

  const validate = useCallback(() => {
    const found = validateNewsForm(values);
    setErrors(found);
    return Object.keys(found).length === 0;
  }, [values]);

  return { values, errors, setField, patch, setError, validate };
}
