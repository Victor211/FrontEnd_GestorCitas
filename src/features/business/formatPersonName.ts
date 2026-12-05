/** Une nombre y apellido solo si el apellido existe (evita "Cancha 1 null"). */
export function formatPersonName(firstName?: string | null, lastName?: string | null): string {
  return [firstName?.trim(), lastName?.trim()].filter(Boolean).join(" ");
}
