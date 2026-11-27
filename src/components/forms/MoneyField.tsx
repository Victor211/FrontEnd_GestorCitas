import { TextField, type TextFieldProps } from "@mui/material";
import type { ChangeEvent } from "react";
import { formatThousands, parseMoneyInput } from "../../utils/money";

type MoneyFieldProps = Omit<TextFieldProps, "type" | "value" | "defaultValue" | "onChange"> & {
  /** Monto entero. `NaN` representa el campo vacío. */
  value: number;
  onChange: (value: number) => void;
};

export function MoneyField({ value, onChange, slotProps, ...props }: MoneyFieldProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const input = event.target;
    const caret = input.selectionStart ?? input.value.length;
    const digitsBeforeCaret = input.value.slice(0, caret).replace(/\D/g, "").length;

    const nextValue = parseMoneyInput(input.value);
    const formatted = formatThousands(nextValue);

    // Al reformatear, el navegador mandaría el cursor al final: se lo reubica después de la misma
    // cantidad de dígitos que tenía a su izquierda.
    let nextCaret = 0;
    for (let digits = 0; nextCaret < formatted.length && digits < digitsBeforeCaret; nextCaret++) {
      if (formatted[nextCaret] !== ".") digits++;
    }
    // Con la tecla Supr sobre un separador, hay que saltarlo para no quedar trabado.
    const { inputType } = event.nativeEvent as InputEvent;
    if (inputType === "deleteContentForward" && formatted[nextCaret] === ".") nextCaret++;

    input.value = formatted;
    input.setSelectionRange(nextCaret, nextCaret);
    onChange(nextValue);
  };

  return (
    <TextField
      {...props}
      type="text"
      value={formatThousands(value)}
      onChange={handleChange}
      slotProps={{ ...slotProps, htmlInput: { inputMode: "numeric" } }}
    />
  );
}
