import { useAuth } from "../auth/hooks/useAuth";
import { getBusinessLabels, type BusinessLabels } from "./businessLabels";
import { getBusinessType } from "./businessType";

/** Etiquetas de la interfaz según el tipo de negocio del usuario autenticado. */
export function useBusinessLabels(): BusinessLabels {
  const { user } = useAuth();
  return getBusinessLabels(getBusinessType(user));
}
