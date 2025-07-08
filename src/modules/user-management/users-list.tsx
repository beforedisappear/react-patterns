import { useState } from "react";

import { UsersTable, UserRow, usersFilters, useUsers } from "@/users";
import {
  ModalUserProvider,
  AddUserModal,
  EditUserModal,
  useUserModalOpen,
} from "@/modal";
import { UsersLayout, UsersHeader } from "@/shared";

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
