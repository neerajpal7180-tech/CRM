export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  LEADS: {
    LIST: '/leads',
    CREATE: '/leads/create',
    EDIT: (id: string) => `/leads/${id}/edit`,
    DETAILS: (id: string) => `/leads/${id}`,
  },
  USERS: {
    LIST: '/users',
    CREATE: '/users/create',
    EDIT: (id: string) => `/users/${id}/edit`,
  },
  PROFILE: '/profile',
};
