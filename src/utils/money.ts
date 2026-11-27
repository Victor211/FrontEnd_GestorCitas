// Máximo de dígitos que un number representa sin perder precisión.
const MAX_DIGITS = 15;

/** Formatea un monto entero con punto como separador de miles (formato es-PY). */
export function formatThousands(value: number): string {
  if (!Number.isFinite(value)) return "";
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Convierte el texto ingresado en un monto entero. Devuelve `NaN` si no hay dígitos. */
export function parseMoneyInput(text: string): number {
  // El guaraní no usa decimales: se descarta una parte decimal final (p. ej. al pegar "1.500,00").
  const digits = text.replace(/,\d{0,2}$/, "").replace(/\D/g, "").slice(0, MAX_DIGITS);
  return digits ? Number(digits) : Number.NaN;
}
