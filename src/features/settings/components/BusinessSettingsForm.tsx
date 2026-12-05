import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { FormErrorAlert } from "../../../components/feedback/FormErrorAlert";
import { useAuth } from "../../auth/hooks/useAuth";
import { BUSINESS_TYPE_OPTIONS } from "../../business/businessType";
import { USER_MANAGEMENT_ROLE } from "../../../app/router/navigation";
import { getApiErrorMessage } from "../../../utils/getApiErrorMessage";
import { useUpdateBusinessSettings } from "../hooks/useUpdateBusinessSettings";
import {
  normalizeBusinessSettingsPayload,
  settingsSchema,
  toSettingsFormValues,
} from "../schemas/settings.schema";
import type { BusinessSettings, SettingsFormValues } from "../types/settings.types";

const TIMEZONE_OPTIONS = [
  "America/Asuncion",
  "America/Argentina/Buenos_Aires",
  "America/Sao_Paulo",
  "America/Santiago",
  "America/Lima",
  "America/Bogota",
  "America/Mexico_City",
  "America/New_York",
  "Europe/Madrid",
  "UTC",
];

interface BusinessSettingsFormProps {
  settings: BusinessSettings;
  onSuccess: (message: string) => void;
}

export function BusinessSettingsForm({ settings, onSuccess }: BusinessSettingsFormProps) {
  const updateMutation = useUpdateBusinessSettings();
  const { user } = useAuth();
  // Igual que la gestión de usuarios: solo el OWNER cambia el tipo de negocio.
  const canEditBusinessType = user?.role === USER_MANAGEMENT_ROLE;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    values: toSettingsFormValues(settings),
    resetOptions: { keepDirtyValues: true },
  });

  const timezoneValue = watch("timezone");
  const disabled = updateMutation.isPending;

  const onSubmit = (values: SettingsFormValues) => {
    const payload = normalizeBusinessSettingsPayload(values, canEditBusinessType);

    updateMutation.mutate(payload, {
      onSuccess: (data) => {
        reset(toSettingsFormValues(data));
        onSuccess("Configuración actualizada correctamente.");
      },
    });
  };

  return (
    <Stack component="form" noValidate spacing={2.5} onSubmit={handleSubmit(onSubmit)}>
      <FormErrorAlert
        message={updateMutation.isError ? getApiErrorMessage(updateMutation.error) : null}
      />

      <TextField
        {...register("name")}
        label="Nombre del negocio"
        error={!!errors.name}
        helperText={errors.name?.message}
        disabled={disabled}
        fullWidth
        required
      />

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
        <TextField
          {...register("phone")}
          label="Teléfono"
          placeholder="+595981123456"
          error={!!errors.phone}
          helperText={errors.phone?.message ?? "Opcional"}
          disabled={disabled}
          fullWidth
        />
        <TextField
          {...register("email")}
          label="Correo electrónico"
          type="email"
          error={!!errors.email}
          helperText={errors.email?.message ?? "Opcional"}
          disabled={disabled}
          fullWidth
        />
      </Box>

      <TextField
        {...register("address")}
        label="Dirección"
        error={!!errors.address}
        helperText={errors.address?.message ?? "Opcional"}
        disabled={disabled}
        fullWidth
      />

      <Autocomplete
        freeSolo
        options={TIMEZONE_OPTIONS}
        value={timezoneValue}
        disabled={disabled}
        onInputChange={(_event, newValue) =>
          setValue("timezone", newValue, { shouldValidate: true, shouldDirty: true })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            label="Zona horaria"
            error={!!errors.timezone}
            helperText={
              errors.timezone?.message ??
              "Utilizá una zona horaria IANA, por ejemplo America/Asuncion."
            }
            required
          />
        )}
      />

      <TextField
        {...register("businessType")}
        value={watch("businessType")}
        select
        label="Tipo de negocio"
        helperText={
          canEditBusinessType ? undefined : "Solo el dueño del negocio puede cambiar el tipo de negocio."
        }
        disabled={disabled || !canEditBusinessType}
        fullWidth
      >
        {BUSINESS_TYPE_OPTIONS.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>

      <Alert severity="warning" sx={{ borderRadius: 2 }}>
        El tipo de negocio cambia los textos del sistema (por ejemplo, Empleados pasa a Espacios) y
        el comportamiento del bot de WhatsApp al tomar reservas.
      </Alert>

      <Alert severity="info" sx={{ borderRadius: 2 }}>
        Cambiar la zona horaria afecta cómo el sistema interpreta fechas y horas futuras. Las
        citas existentes permanecen almacenadas en UTC.
      </Alert>

      <Stack direction="row" sx={{ justifyContent: { xs: "stretch", sm: "flex-end" } }}>
        <Button
          type="submit"
          variant="contained"
          disabled={!isDirty || disabled}
          startIcon={disabled ? <CircularProgress size={16} color="inherit" /> : undefined}
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          {disabled ? "Guardando..." : "Guardar cambios"}
        </Button>
      </Stack>
    </Stack>
  );
}
