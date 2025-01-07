import { AddUserModal, EditUserModal } from '@/features/user-modal';
import { UsersList } from '@/features/users-list';

import { Providers } from './providers';

export const UsersPage = () => {
  return (
    <Providers>
      <UsersList />
      <AddUserModal />
      <EditUserModal />
    </Providers>
  );
};
