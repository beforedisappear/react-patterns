import { TUser } from '@/kernel/user';

import { UserService } from '../user.service';
import { usersStore } from '../users.store';
import { useEffect } from 'react';

export const useUsers = ({
  shouldFetch,
}: {
  shouldFetch: boolean;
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
    if (shouldFetch)
      UserService.getUsers().then((res) => setUsers(res));
  }, []);

  return {
    users,
    createUser,
    updateUser,
    deleteUser,
  };
};
