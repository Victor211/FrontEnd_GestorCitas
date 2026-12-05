import type { BusinessType, CurrentUser } from "../auth/types/auth.types";

export type { BusinessType };

export const DEFAULT_BUSINESS_TYPE: BusinessType = "APPOINTMENTS";

export const BUSINESS_TYPE_OPTIONS: { value: BusinessType; label: string }[] = [
  { value: "APPOINTMENTS", label: "Turnos con profesionales" },
  { value: "SPACE_RENTAL", label: "Alquiler de espacios" },
];

/** Tipo de negocio del usuario; si el backend no lo envía se asume APPOINTMENTS. */
export function getBusinessType(user: Pick<CurrentUser, "businessType"> | null | undefined): BusinessType {
  return user?.businessType ?? DEFAULT_BUSINESS_TYPE;
}

export function isSpaceRental(
  userOrType: Pick<CurrentUser, "businessType"> | BusinessType | null | undefined,
): boolean {
  const type = typeof userOrType === "string" ? userOrType : getBusinessType(userOrType);
  return type === "SPACE_RENTAL";
}
