import { create } from "zustand";
import { UsersStore } from "../../domain.ts";

export const useUsersStore = create<UsersStore>((setState, getState) => ({
  users: [],
  setUsers: (users) => {
    setState({
      users,
    });
  },
  addUser: (user) => {
    const { users } = getState();

    setState({
      users: [...users, user],
    });
  },
  updateUser: (updatedUser) => {
    const { users } = getState();

    setState({
      users: users.map((user) =>
        user.id === updatedUser.id ? updatedUser : user,
      ),
    });
  },
  removeUser: (userId) => {
    const { users } = getState();

    setState({
      users: users.filter((user) => user.id !== userId),
    });
  },
}));
