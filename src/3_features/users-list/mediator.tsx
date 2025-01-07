import { useUsers } from '@/services/user';

import { Button } from '@/shared/ui/button';

import { useUsersListModalsContext } from './contexts/modals-context';
import { useFilteredUsers } from './hooks/use-filtered-users';
import { UsersListHead } from './ui/users-list-head';
import { UsersListHeader } from './ui/users-list-header';
import { UsersListLayout } from './ui/users-list-layout';
import { UserRow } from './ui/users-list-user-row';

export const UsersList = () => {
  const { deleteUser, users } = useUsers({
    shouldFetch: true,
  });

  const { filteredUsers, searchQuery, setSearchQuery } =
    useFilteredUsers({ users });

  const { openCreateUserModal, openEditUserModal } =
    useUsersListModalsContext();

  return (
    <UsersListLayout
      header={
        <UsersListHeader
          openCreateUserModal={openCreateUserModal}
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
              <Button
                variant="ghost-destructive"
                onClick={() => deleteUser(user.id)}
              >
                Delete
              </Button>
            </>
          }
        />
      ))}
    />
  );

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search users..."
          className="p-2 border rounded"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={openCreateUserModal}
        >
          Add User
        </button>
      </div>

      <div className="bg-white shadow-md rounded">
        <table className="min-w-full">
          <thead>
            <UsersListHead />
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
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
                    <Button
                      variant="ghost-destructive"
                      onClick={() => deleteUser(user.id)}
                    >
                      Delete
                    </Button>
                  </>
                }
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
