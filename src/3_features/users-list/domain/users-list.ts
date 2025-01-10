import { TUser } from '@/services/user';

export const filterUsers = (users: TUser[], searchQuery: string) => {
  if (!searchQuery) return users;

  const lowerCaseQuery = searchQuery.toLowerCase();
  return users.filter(
    (user) =>
      user.name.toLowerCase().includes(lowerCaseQuery) ||
      user.email.toLowerCase().includes(lowerCaseQuery) ||
      user.role.toLowerCase().includes(lowerCaseQuery)
  );
};
