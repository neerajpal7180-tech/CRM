import { ROUTES } from './routes';
import { PERMISSIONS } from '@/lib/permissions';

export interface SidebarItem {
  label: string;
  href: string;
  icon: string;
  permission?: keyof typeof PERMISSIONS;
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    label: 'Dashboard',
    href: ROUTES.DASHBOARD,
    icon: 'LayoutDashboard',
    permission: 'DASHBOARD_VIEW',
  },
  {
    label: 'Leads',
    href: ROUTES.LEADS.LIST,
    icon: 'Briefcase',
    permission: 'LEADS_VIEW',
  },
  {
    label: 'Users',
    href: ROUTES.USERS.LIST,
    icon: 'Users',
    permission: 'USERS_VIEW',
  },
  {
    label: 'Profile',
    href: ROUTES.PROFILE,
    icon: 'User',
  },
];
