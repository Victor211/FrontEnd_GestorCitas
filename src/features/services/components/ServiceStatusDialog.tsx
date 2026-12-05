import {
  StatusChangeDialog,
  type StatusAction,
  type StatusChangeCopy,
} from "../../../components/feedback/StatusChangeDialog";
import type { BusinessLabels } from "../../business/businessLabels";
import { useBusinessLabels } from "../../business/useBusinessLabels";
import { useServiceStatus } from "../hooks/useServiceStatus";
import type { Service } from "../types/service.types";

function getCopy({ service }: BusinessLabels): StatusChangeCopy {
  return {
    entityLabel: service.One,
    deactivateTitle: `Desactivar ${service.one}`,
    deactivateDescription: `¿Deseás desactivar este ${service.one}? No estará disponible para nuevas reservas, pero conservará su historial.`,
    activateTitle: `Activar ${service.one}`,
    activateDescription: `¿Deseás activar este ${service.one}? Volverá a estar disponible para nuevas reservas, según su configuración.`,
  };
}

export interface ServiceStatusTarget {
  service: Service;
  action: StatusAction;
}

interface ServiceStatusDialogProps {
  target: ServiceStatusTarget | null;
  onClose: () => void;
  onNotify: (message: string, severity?: "success" | "info") => void;
}

export function ServiceStatusDialog({ target, onClose, onNotify }: ServiceStatusDialogProps) {
  const mutation = useServiceStatus();
  const labels = useBusinessLabels();

  return (
    <StatusChangeDialog
      target={target ? { id: target.service.id, name: target.service.name } : null}
      action={target?.action ?? "deactivate"}
      copy={getCopy(labels)}
      mutation={mutation}
      onClose={onClose}
      onNotify={onNotify}
    />
  );
}
