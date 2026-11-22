export const PERMISSIONS = {
  member: [
    "games:read",
    "borrowings:create",
    "borrowings:read_own",
    "borrowings:cancel_own",
  ],
  staff: [
    "games:read",
    "borrowings:create",
    "borrowings:read_own",
    "borrowings:cancel_own",
    "games:create",
    "games:update",
    "games:delete",
    "borrowings:read_all",
    "borrowings:process",
  ],
  admin: [
    "games:read",
    "borrowings:create",
    "borrowings:read_own",
    "borrowings:cancel_own",
    "games:create",
    "games:update",
    "games:delete",
    "borrowings:read_all",
    "borrowings:process",
    "users:manage",
  ],
};

export function can(role, permission) {
  return PERMISSIONS[role]?.includes(permission) ?? false;
}
