import dayjs from "dayjs";

/** Máximo de unidades seguidas que acepta el backend en alquiler de espacios. */
export const MAX_RENTAL_UNITS = 6;

export const RENTAL_UNIT_OPTIONS = Array.from({ length: MAX_RENTAL_UNITS }, (_, index) => index + 1);

/** "3 horas" si la unidad es de 60 min; si no, "3 × 30 min". */
export function formatRentalUnits(units: number, unitMinutes?: number): string {
  if (unitMinutes === undefined || unitMinutes === 60) {
    return units === 1 ? "1 hora" : `${units} horas`;
  }
  return `${units} × ${unitMinutes} min`;
}

/** Fin de la reserva: inicio + duración de la unidad × cantidad. */
export function getRentalEnd(startAt: string, unitMinutes: number, units: number): dayjs.Dayjs {
  return dayjs(startAt).add(unitMinutes * units, "minute");
}
