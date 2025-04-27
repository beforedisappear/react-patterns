import { useState } from "react";
import { useUsers } from "./hooks/use-users";
import { usersFilters } from "./shared/users-filters";
import { ModalUserProvider } from "./modal/modal-provider";
import { AddUserModal } from "./modal/components/user/add-user";
import { EditUserModal } from "./modal/components/user/edit-user";

import { UsersTable } from "./components/users-table";
import { UserRow } from "./components/user-row";
import { UsersLayout } from "./components/app-layout";
import { UsersHeader } from "./components/header";
import { useUserModalOpen } from "./modal";

function UsersListComponent() {
  const [searchQuery, setSearchQuery] = useState("");

  const { users, createUser, deleteUser, updateUser } = useUsers();
  const { addUser, editUser } = useUserModalOpen();

  const { filteredUsers } = usersFilters(users, searchQuery);

  return (
    <UsersLayout>
      <UsersHeader
        addUser={addUser}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <UsersTable
        body={filteredUsers.map((user) => (
          <UserRow
            user={user}
            deleteUser={deleteUser}
            editUser={editUser}
            key={user.id}
          />
        ))}
      />
      <AddUserModal createUser={createUser} />
      <EditUserModal updateUser={updateUser} />
    </UsersLayout>
  );
}

export default function UsersList() {
  return (
    <ModalUserProvider>
      <UsersListComponent />
    </ModalUserProvider>
  );
}
