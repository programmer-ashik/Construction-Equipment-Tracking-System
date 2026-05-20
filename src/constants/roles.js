const ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  OPERATOR: "operator",
  VIEWER: "viewer",
};

const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: ["*"],
  [ROLES.MANAGER]: [
    "read:equipment",
    "create:equipment",
    "update:equipment",
    "delete:equipment",
    "read:operators",
    "create:operators",
    "update:operators",
    "read:geofences",
    "create:geofences",
    "update:geofences",
    "read:analytics",
  ],
  [ROLES.OPERATOR]: [
    "read:equipment",
    "update:equipment:status",
    "read:geofences",
    "read:tracking",
  ],
  [ROLES.VIEWER]: ["read:equipment", "read:tracking"],
};

export { ROLES, ROLE_PERMISSIONS };
