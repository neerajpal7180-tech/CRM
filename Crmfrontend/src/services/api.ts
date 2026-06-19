import api from '@/lib/axios';

// Base API endpoints or common helper functions
export const getErrorMessage = (error: any): string => {
  return error.response?.data?.message || error.message || 'An unknown error occurred';
};
