import type { SessionEndReason } from "../../../api/client/sessionManager";

export interface LoginRequest {
  email: string;
  password: string;
}

export type BusinessType = "APPOINTMENTS" | "SPACE_RENTAL";

export interface RegisterRequest {
  ownerFirstName: string;
  ownerLastName: string;
  email: string;
  password: string;
  businessName: string;
  businessPhone: string;
  businessEmail?: string;
  businessAddress?: string;
  businessTimezone: string;
  businessType?: BusinessType;
}

export interface CurrentUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  businessId: number;
  businessName: string;
  businessType?: BusinessType;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  user: CurrentUser;
}

export interface AuthContextValue {
  accessToken: string | null;
  user: CurrentUser | null;
  authenticated: boolean;
  isInitializing: boolean;
  sessionNotice: SessionEndReason | null;
  loginSession: (authResponse: AuthResponse) => void;
  logout: () => Promise<void>;
  clearSessionNotice: () => void;
  refreshCurrentUser: () => void;
}
