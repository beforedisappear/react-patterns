import { includesCaseInsensitive } from "@/shared/lib/string";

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
  ({ name, email, role }: { name: string; email: string; role: string }) =>
    includesCaseInsensitive({ string: name, searchString: searchQuery }) ||
    includesCaseInsensitive({ string: email, searchString: searchQuery }) ||
    includesCaseInsensitive({ string: role, searchString: searchQuery });
