// The permission catalog: one `resource:action` string per capability the UI can gate on.
// UI code checks permissions, never roles, so roles can change without touching components.
export const PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard:view",

  ORDERS_READ: "orders:read",
  ORDERS_WRITE: "orders:write",

  QUOTES_READ: "quotes:read",
  QUOTES_WRITE: "quotes:write",

  CUSTOMERS_READ: "customers:read",
  CUSTOMERS_WRITE: "customers:write",

  REPORTS_READ: "reports:read",

  USERS_READ: "users:read",
  USERS_MANAGE: "users:manage",

  SETTINGS_READ: "settings:read",
  SETTINGS_MANAGE: "settings:manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
