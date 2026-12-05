export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED"
  | "NO_SHOW";

export interface Appointment {
  id: number;
  businessId: number;
  customerId: number;
  customerName: string;
  employeeId: number;
  employeeName: string;
  serviceId: number;
  serviceName: string;
  serviceDurationMinutes: number;
  servicePrice: number;
  startAt: string;
  /** Fin del tramo completo (ya incluye todas las unidades). */
  endAt: string;
  /** Cantidad de unidades reservadas (horas o bloques). Siempre 1 en turnos. */
  units?: number;
  /** Precio del servicio × unidades. */
  totalPrice?: number;
  status: AppointmentStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAppointmentRequest {
  customerId: number;
  employeeId: number;
  serviceId: number;
  startAt: string;
  /** Solo en alquiler de espacios (1–6). Se omite en turnos. */
  units?: number;
  notes?: string;
}

export interface RescheduleAppointmentRequest {
  startAt: string;
}

export interface UpdateAppointmentStatusRequest {
  status: AppointmentStatus;
}

export interface AppointmentFilters {
  page: number;
  size: number;
  employeeId?: number;
  customerId?: number;
  status?: AppointmentStatus;
  from?: string;
  to?: string;
}

export interface AppointmentFormValues {
  customerId: number;
  employeeId: number;
  serviceId: number;
  startAt: string;
  units: number;
  notes: string;
}
