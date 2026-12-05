import type { BusinessType } from "../auth/types/auth.types";

/** Sustantivo con sus formas. Todos los usados son masculinos, así que artículos y adjetivos no cambian. */
export interface Noun {
  /** "empleado" */
  one: string;
  /** "empleados" */
  many: string;
  /** "Empleado" */
  One: string;
  /** "Empleados" */
  Many: string;
}

export interface BusinessLabels {
  isSpaceRental: boolean;
  /** Recurso que atiende la reserva: empleado o espacio. */
  employee: Noun;
  /** Lo que se reserva: servicio o tipo de espacio. */
  service: Noun;
  employeesPageDescription: string;
  servicesPageDescription: string;
  employeeNameField: string;
  employeeServicesHelper: string;
  duration: string;
  durationField: string;
  price: string;
  priceField: string;
}

function noun(one: string, many: string): Noun {
  const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
  return { one, many, One: capitalize(one), Many: capitalize(many) };
}

const LABELS: Record<BusinessType, BusinessLabels> = {
  APPOINTMENTS: {
    isSpaceRental: false,
    employee: noun("empleado", "empleados"),
    service: noun("servicio", "servicios"),
    employeesPageDescription: "Gestioná el equipo que trabaja en tu negocio.",
    servicesPageDescription: "Administrá los servicios que ofrece tu negocio.",
    employeeNameField: "Nombre",
    employeeServicesHelper: "Servicios que puede realizar este empleado.",
    duration: "Duración",
    durationField: "Duración (minutos)",
    price: "Precio",
    priceField: "Precio (₲)",
  },
  SPACE_RENTAL: {
    isSpaceRental: true,
    employee: noun("espacio", "espacios"),
    service: noun("tipo de espacio", "tipos de espacio"),
    employeesPageDescription: "Gestioná las canchas, salones y demás espacios que se reservan.",
    servicesPageDescription: "Definí los tipos de espacio, su unidad de cobro y su precio.",
    employeeNameField: "Nombre del espacio",
    employeeServicesHelper: "Tipos de espacio a los que pertenece este espacio.",
    duration: "Duración por unidad",
    durationField: "Duración por unidad (min, 60 = por hora)",
    price: "Precio por hora",
    priceField: "Precio por hora (₲)",
  },
};

export function getBusinessLabels(type: BusinessType): BusinessLabels {
  return LABELS[type];
}
