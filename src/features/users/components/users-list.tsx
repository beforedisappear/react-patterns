import { UsersTableActions } from "./users-table-actions";
import { UsersTable } from "./users-table";
import { useUsers } from "@/services/users/use-users";
import { globalEventEmitter } from "@/kernel/events";
import { useUsersSearchContext } from "./users-search-context";

export function UsersList() {
  const { users, deleteUser } = useUsers();

  const openEditUserModal = globalEventEmitter.bindEmit("openEditUserModal");

  const { usersSearch } = useUsersSearchContext();

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(usersSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(usersSearch.toLowerCase()) ||
      user.role.toLowerCase().includes(usersSearch.toLowerCase()),
  );

  return (
    <>
      <UsersTable
        filteredUsers={filteredUsers}
        tableActions={(user) => (
          <UsersTableActions
            onDelete={() => deleteUser(user.id)}
            onEdit={() => openEditUserModal(user)}
          />
        )}
      />
    </>
  );
}
