import { z } from "zod";
import type { BusinessLabels } from "../../business/businessLabels";
import { HEX_COLOR_REGEX } from "../../services/schemas/service.schema";
import type { CreateEmployeeRequest, Employee } from "../types/employee.types";

function isValidEmailFormat(value: string): boolean {
  return z.string().email().safeParse(value).success;
}

export const createEmployeeSchema = (labels: BusinessLabels) =>
  z.object({
    firstName: z
      .string()
      .trim()
      .min(2, "El nombre debe tener al menos 2 caracteres.")
      .max(100, "El nombre no puede superar los 100 caracteres."),
    // Opcional: en alquiler de espacios no se usa ("Cancha 1").
    lastName: z
      .string()
      .trim()
      .refine((value) => value === "" || value.length >= 2, "El apellido debe tener al menos 2 caracteres.")
      .refine((value) => value.length <= 100, "El apellido no puede superar los 100 caracteres."),
    phone: z
      .string()
      .trim()
      .max(30, "El teléfono no puede superar los 30 caracteres."),
    email: z
      .string()
      .trim()
      .max(150, "El email no puede superar los 150 caracteres.")
      .refine((value) => value === "" || isValidEmailFormat(value), "Ingresá un email válido."),
    color: z
      .string()
      .trim()
      .regex(HEX_COLOR_REGEX, "El color debe tener el formato #RRGGBB."),
    serviceIds: z
      .array(z.number())
      .min(1, `Seleccioná al menos un ${labels.service.one}.`)
      .refine((ids) => new Set(ids).size === ids.length, `No se pueden repetir ${labels.service.many}.`),
  });

export type EmployeeFormValues = z.infer<ReturnType<typeof createEmployeeSchema>>;

export const employeeFormDefaultValues: EmployeeFormValues = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  color: "#1976D2",
  serviceIds: [],
};

export function toEmployeeFormValues(employee: Employee): EmployeeFormValues {
  return {
    firstName: employee.firstName,
    lastName: employee.lastName ?? "",
    phone: employee.phone ?? "",
    email: employee.email ?? "",
    color: employee.color,
    serviceIds: employee.services.map((service) => service.id),
  };
}

export function normalizeEmployeePayload(
  values: EmployeeFormValues,
): CreateEmployeeRequest {
  return {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim() || null,
    phone: values.phone.trim() || null,
    email: values.email.trim() || null,
    color: values.color.toUpperCase(),
    serviceIds: values.serviceIds,
  };
}
