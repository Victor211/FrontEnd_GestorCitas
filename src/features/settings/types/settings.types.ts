import type { BusinessType } from "../../auth/types/auth.types";

export interface BusinessSettings {
  id: number;
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  timezone: string;
  businessType?: BusinessType;
  whatsappConfigured: boolean;
}

export interface UpdateBusinessSettingsRequest {
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  timezone: string;
  /** Solo OWNER; si se omite, el backend conserva el tipo actual. */
  businessType?: BusinessType;
}

export interface SettingsFormValues {
  name: string;
  phone: string;
  email: string;
  address: string;
  timezone: string;
  businessType: BusinessType;
}
