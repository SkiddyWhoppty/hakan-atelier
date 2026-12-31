import { useCallback, useRef, useState } from "react";
import type { Dictionary } from "../../i18n/de";

type FormText = Dictionary["contact"]["form"];
export type Piece = keyof FormText["pieces"];
export type Material = keyof FormText["materials"];
export type Task = keyof FormText["tasks"];

export type Values = {
  name: string;
  email: string;
  piece: Piece | "";
  quantity: string;
  material: Material | "";
  task: Task | "";
  message: string;
};
export type Field = keyof Values;
export type ErrorKey = keyof FormText["errors"];
export type Errors = Partial<Record<Field, ErrorKey>>;

const empty: Values = { name: "", email: "", piece: "", quantity: "1", material: "", task: "", message: "" };

function check(values: Values, fields: readonly Field[]): Errors {
  const errors: Errors = {};
  for (const field of fields) {
    const value = values[field].trim();
    if (field === "quantity") {
      if (!/^[1-9]\d{0,5}$/.test(value)) errors.quantity = "quantity";
    } else if (!value) errors[field] = field;
    else if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) errors.email = "emailFormat";
  }
  return errors;
}

/**
 * State shared by the three contact form designs. Errors appear once a group
 * of fields has been submitted and disappear as soon as the entry is fixed.
 * Nothing is sent anywhere.
 */
export function useOrderForm() {
  const [values, setValues] = useState<Values>(empty);
  const [checked, setChecked] = useState<readonly Field[]>([]);
  const [done, setDone] = useState(false);
  const root = useRef<HTMLFormElement>(null);

  const set = useCallback(<F extends Field>(field: F, value: Values[F]) => {
    setValues((current) => ({ ...current, [field]: value }));
  }, []);

  /** Checks fields in reading order and focuses the first one with a problem. */
  const validate = useCallback(
    (fields: readonly Field[]) => {
      setChecked((current) => [...new Set([...current, ...fields])]);
      const found = check(values, fields);
      const first = fields.find((field) => found[field]);
      if (first) root.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return !first;
    },
    [values],
  );

  const restart = useCallback(() => {
    setValues(empty);
    setChecked([]);
    setDone(false);
  }, []);

  return { values, set, errors: check(values, checked), validate, root, done, finish: () => setDone(true), restart };
}

export type OrderForm = ReturnType<typeof useOrderForm>;

export const typedKeys = <T extends object>(object: T) => Object.keys(object) as (keyof T)[];
