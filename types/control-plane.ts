export type TenantStatus = 'pending' | 'active' | 'suspended' | 'failed';

export type TenantRecord = {
  subdomain: string;
  databaseName: string;
  status: TenantStatus;
  createdAt: string;
  provisioningError?: string | null;
  firstName?: string | null;
  secondName?: string | null;
};

export type ControlPlaneUser = {
  email: string;
  name: string;
  picture?: string;
};

export type AppContextPayload =
  | {
      mode: 'control';
      controlPlaneHost: string;
    }
  | {
      mode: 'tenant';
      tenant: TenantRecord;
      spacetimeToken?: string;
    }
  | {
      mode: 'unknown';
      host: string;
    };
