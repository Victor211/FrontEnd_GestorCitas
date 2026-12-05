import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, MenuItem, Stack, TextField } from "@mui/material";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useBusinessLabels } from "../../business/useBusinessLabels";
import { formatRentalUnits, getRentalEnd, RENTAL_UNIT_OPTIONS } from "../../business/rentalUnits";
import { useServices } from "../../services/hooks/useServices";
import { formatServicePrice } from "../../services/utils/formatters";
import { createAppointmentSchema } from "../schemas/appointment.schema";
import type { AppointmentFormValues } from "../types/appointment.types";
import { CustomerSelect } from "./CustomerSelect";
import { EmployeeSelect } from "./EmployeeSelect";
import { ServiceSelect } from "./ServiceSelect";

// Mismos parámetros que ServiceSelect: comparten la caché de la consulta.
const SERVICES_SELECTOR_PARAMS = { page: 0, size: 100 };

interface AppointmentFormProps {
  formId: string;
  defaultValues: AppointmentFormValues;
  onSubmit: (values: AppointmentFormValues) => void;
  disabled?: boolean;
}

export function AppointmentForm({
  formId,
  defaultValues,
  onSubmit,
  disabled = false,
}: AppointmentFormProps) {
  const labels = useBusinessLabels();
  const schema = useMemo(() => createAppointmentSchema(labels), [labels]);
  const servicesQuery = useServices(SERVICES_SELECTOR_PARAMS);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const customerId = watch("customerId");
  const serviceId = watch("serviceId");
  const employeeId = watch("employeeId");
  const startAt = watch("startAt");
  const units = watch("units");
  const selectedService = servicesQuery.data?.content.find((service) => service.id === serviceId);

  useEffect(() => {
    setValue("employeeId", 0, { shouldValidate: false, shouldDirty: false });
  }, [serviceId, setValue]);

  return (
    <Stack
      component="form"
      id={formId}
      noValidate
      spacing={2}
      onSubmit={handleSubmit(onSubmit)}
    >
      <CustomerSelect
        value={customerId}
        onChange={(id) => setValue("customerId", id, { shouldValidate: true, shouldDirty: true })}
        error={errors.customerId?.message}
        disabled={disabled}
      />
      <ServiceSelect
        value={serviceId}
        onChange={(id) => setValue("serviceId", id, { shouldValidate: true, shouldDirty: true })}
        error={errors.serviceId?.message}
        disabled={disabled}
      />
      <EmployeeSelect
        value={employeeId}
        onChange={(id) => setValue("employeeId", id, { shouldValidate: true, shouldDirty: true })}
        serviceId={serviceId || null}
        error={errors.employeeId?.message}
        disabled={disabled}
      />
      <TextField
        {...register("startAt")}
        type="datetime-local"
        label="Fecha y hora"
        error={!!errors.startAt}
        helperText={errors.startAt?.message}
        disabled={disabled}
        fullWidth
        required
        slotProps={{ inputLabel: { shrink: true } }}
      />
      {labels.isSpaceRental && (
        <TextField
          select
          label="Cantidad de horas"
          value={units}
          onChange={(event) =>
            setValue("units", Number(event.target.value), { shouldValidate: true, shouldDirty: true })
          }
          error={!!errors.units}
          helperText={
            errors.units?.message ??
            (selectedService && selectedService.durationMinutes !== 60
              ? `Cada unidad dura ${selectedService.durationMinutes} min.`
              : undefined)
          }
          disabled={disabled}
          fullWidth
          required
        >
          {RENTAL_UNIT_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {formatRentalUnits(option, selectedService?.durationMinutes)}
            </MenuItem>
          ))}
        </TextField>
      )}
      {labels.isSpaceRental && selectedService && (
        <Alert severity="info" icon={false} sx={{ borderRadius: 2 }}>
          {startAt && (
            <>
              Termina a las{" "}
              <strong>{getRentalEnd(startAt, selectedService.durationMinutes, units).format("HH:mm")}</strong>
              {" · "}
            </>
          )}
          Total: <strong>{formatServicePrice(selectedService.price * units)}</strong>
        </Alert>
      )}
      <TextField
        {...register("notes")}
        label="Notas"
        multiline
        minRows={3}
        maxRows={6}
        error={!!errors.notes}
        helperText={errors.notes?.message ?? "Opcional"}
        disabled={disabled}
        fullWidth
      />
    </Stack>
  );
}
