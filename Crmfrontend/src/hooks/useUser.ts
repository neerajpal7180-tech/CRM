import { useUserStore } from '@/store/userStore';
import { UserQueryParams } from '@/types/user.types';
import { UserInput } from '@/schemas/user.schema';

export function useUser() {
  const {
    users,
    totalCount,
    selectedUser,
    isLoading,
    error,
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
    setSelectedUser,
  } = useUserStore();

  const getFilteredUsers = async (params?: UserQueryParams) => {
    await fetchUsers(params);
  };

  const getUserDetails = async (id: string) => {
    await fetchUserById(id);
  };

  const handleCreateUser = async (data: UserInput) => {
    await createUser(data);
  };

  const handleUpdateUser = async (id: string, data: Partial<UserInput>) => {
    await updateUser(id, data);
  };

  const handleDeleteUser = async (id: string) => {
    await deleteUser(id);
  };

  return {
    users,
    totalCount,
    selectedUser,
    isLoading,
    error,
    getFilteredUsers,
    getUserDetails,
    createUser: handleCreateUser,
    updateUser: handleUpdateUser,
    deleteUser: handleDeleteUser,
    setSelectedUser,
  };
}
