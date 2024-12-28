export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type UsersStore = {
  users: User[];
  setUsers: (users: User[]) => void;
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  removeUser: (userId: string) => void;
};

export const getUserFilterBySearchQuery =
  (searchQuery: string) =>
  (user: { name: string; email: string; role: string }) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase());
