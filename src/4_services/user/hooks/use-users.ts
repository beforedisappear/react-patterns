import { TUser } from '@/kernel/user';

import { UserService } from '../user.service';
import { usersStore } from '../users.store';
import { useEffect } from 'react';

export const useUsers = ({
  shouldFetch,
  mode = 'lazy',
}: {
  shouldFetch: boolean;
  mode?: 'lazy' | 'eager';
}) => {
  const users = usersStore.use.users();
  const deleteUserFromStore = usersStore.use.deleteUser();
  const addUserToStore = usersStore.use.addUser();
  const updateUserInStore = usersStore.use.updateUser();
  const setUsers = usersStore.use.setUsers();

  const deleteUser = async (id: string) => {
    try {
      await UserService.deleteUser(id);
      deleteUserFromStore(id);
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const updateUser = async (user: TUser) => {
    try {
      await UserService.updateUser(user);
      updateUserInStore(user);
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const createUser = async (user: Omit<TUser, 'id'>) => {
    try {
      const newUser = await UserService.createUser(user);
      addUserToStore(newUser);
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  useEffect(() => {
    if (!shouldFetch) return;
    if (mode === 'eager') {
      UserService.getUsers().then((res) => setUsers(res));
    } else if (mode === 'lazy' && users.length === 0) {
      UserService.getUsers().then((res) => setUsers(res));
    }
  }, [shouldFetch, mode, users.length]);

  return {
    users,
    createUser,
    updateUser,
    deleteUser,
  };
};
