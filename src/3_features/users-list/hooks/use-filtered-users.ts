import { TUser } from '@/services/user';

import { useState } from 'react';

export const useFilteredUsers = ({ users }: { users: TUser[] }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return { filteredUsers, searchQuery, setSearchQuery };
};
