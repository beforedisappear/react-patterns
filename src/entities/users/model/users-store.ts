import { create } from "zustand";
import { addItem, removeItemById, updateItemById } from "@/shared/lib/items";
import { UsersStore } from "../domain";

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
      users: addItem({ items: users, item: user }),
    });
  },
  updateUser: (updatedUser) => {
    const { users } = getState();

    setState({
      users: updateItemById({
        items: users,
        id: updatedUser.id,
        updateItem: updatedUser,
      }),
    });
  },
  removeUser: (userId) => {
    const { users } = getState();

    setState({
      users: removeItemById({ items: users, id: userId }),
    });
  },
}));
