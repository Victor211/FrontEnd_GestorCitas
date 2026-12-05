import {
  StatusChangeDialog,
  type StatusAction,
  type StatusChangeCopy,
} from "../../../components/feedback/StatusChangeDialog";
import type { BusinessLabels } from "../../business/businessLabels";
import { formatPersonName } from "../../business/formatPersonName";
import { useBusinessLabels } from "../../business/useBusinessLabels";
import { useEmployeeStatus } from "../hooks/useEmployeeStatus";
import type { Employee } from "../types/employee.types";

function getCopy({ employee, service }: BusinessLabels): StatusChangeCopy {
  return {
    entityLabel: employee.One,
    deactivateTitle: `Desactivar ${employee.one}`,
    deactivateDescription: `¿Deseás desactivar este ${employee.one}? No podrá recibir nuevas reservas, pero se conservará su historial.`,
    activateTitle: `Activar ${employee.one}`,
    activateDescription: `¿Deseás activar este ${employee.one}? Volverá a estar disponible para nuevas reservas. Debe tener al menos un ${service.one} activo asignado.`,
  };
}

export interface EmployeeStatusTarget {
  employee: Employee;
  action: StatusAction;
}

interface EmployeeStatusDialogProps {
  target: EmployeeStatusTarget | null;
  onClose: () => void;
  onNotify: (message: string, severity?: "success" | "info") => void;
}

export function EmployeeStatusDialog({ target, onClose, onNotify }: EmployeeStatusDialogProps) {
  const mutation = useEmployeeStatus();
  const labels = useBusinessLabels();

  return (
    <StatusChangeDialog
      target={
        target
          ? {
              id: target.employee.id,
              name: formatPersonName(target.employee.firstName, target.employee.lastName),
            }
          : null
      }
      action={target?.action ?? "deactivate"}
      copy={getCopy(labels)}
      mutation={mutation}
      onClose={onClose}
      onNotify={onNotify}
    />
  );
}
