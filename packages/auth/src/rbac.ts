// RBAC utilities (we implement actual express middleware in api app, but types/logic here)
import { UserRole } from '@hr-copilot/database'

export const roleHierarchy: Record<UserRole, number> = {
  OWNER: 4,
  ADMIN: 3,
  RECRUITER: 2,
  VIEWER: 1,
}

export function hasRequiredRole(userRole: UserRole, requiredRole: UserRole): boolean {
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole]
}
