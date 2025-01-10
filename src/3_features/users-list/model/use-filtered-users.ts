import { TUser } from '@/services/user';

import { filterUsers } from '../domain/users-list';
import { useMemo, useState } from 'react';

export const useFilteredUsers = ({ users }: { users: TUser[] }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = useMemo(() => {
    return filterUsers(users, searchQuery);
  }, [users, searchQuery]);

  return { filteredUsers, searchQuery, setSearchQuery };
};
