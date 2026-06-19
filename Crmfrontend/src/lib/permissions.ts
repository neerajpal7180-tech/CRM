import { UserRole } from '@/types/auth.types';

export const PERMISSIONS = {
  USERS_VIEW: ['ADMIN', 'MANAGER'],
  USERS_MANAGE: ['ADMIN'],
  LEADS_VIEW: ['ADMIN', 'MANAGER', 'SALES'],
  LEADS_CREATE: ['ADMIN', 'MANAGER', 'SALES'],
  LEADS_EDIT: ['ADMIN', 'MANAGER', 'SALES'],
  LEADS_DELETE: ['ADMIN', 'MANAGER'],
  DASHBOARD_VIEW: ['ADMIN', 'MANAGER', 'SALES'],
};

export function hasPermission(role: UserRole, permission: keyof typeof PERMISSIONS): boolean {
  const allowedRoles = PERMISSIONS[permission];
  return allowedRoles ? allowedRoles.includes(role) : false;
}
