import type { User } from "@/interfaces/user-modal-events";

export function usersFilters(users: User[], searchQuery: string) {
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return { filteredUsers };
}
