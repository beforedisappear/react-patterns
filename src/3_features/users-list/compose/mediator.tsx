import { useUsers } from '@/services/user';

import { Button } from '@/shared/ui/button';

import { useFilteredUsers } from '../model/use-filtered-users';
import { UsersListHead } from '../ui/users-list-head';
import { UsersListHeader } from '../ui/users-list-header';
import { UsersListLayout } from '../ui/users-list-layout';
import { UserRow } from '../ui/users-list-user-row';
import { AddUserModal, EditUserModal, useUserModalOpen } from '../user-modal';

export const UsersList = () => {
  const { deleteUser, users } = useUsers({
    shouldFetch: true,
  });

  const { filteredUsers, searchQuery, setSearchQuery } = useFilteredUsers({ users });

  const { openAddUserModal, openEditUserModal } = useUserModalOpen();

  return (
    <UsersListLayout
      header={
        <UsersListHeader
          openCreateUserModal={openAddUserModal}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      }
      thead={<UsersListHead />}
      tbody={filteredUsers.map((user) => (
        <UserRow
          user={user}
          key={user.id}
          actions={
            <>
              <Button
                className="mr-3"
                variant="ghost-secondary"
                onClick={() => {
                  openEditUserModal(user);
                }}
              >
                Edit
              </Button>
              <Button variant="ghost-destructive" onClick={() => deleteUser(user.id)}>
                Delete
              </Button>
            </>
          }
        />
      ))}
      modals={
        <>
          <AddUserModal />
          <EditUserModal />
        </>
      }
    />
  );
};
