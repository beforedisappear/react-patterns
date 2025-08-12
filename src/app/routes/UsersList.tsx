import { useState } from "react";

import { UsersTable, UserRow, usersFilters, useUsers } from "@/modules/users";
import {
  ModalUserProvider,
  AddUserModal,
  EditUserModal,
} from "@/modules/modal";
import { UsersLayout } from "../components/layout";
import { UsersHeader } from "../components/header";
import { userEventEmitter } from "@/interfaces/user-modal-events";

function UsersListComponent() {
  const [searchQuery, setSearchQuery] = useState("");

  const { users, createUser, deleteUser, updateUser } = useUsers();

  const { filteredUsers } = usersFilters(users, searchQuery);

  return (
    <UsersLayout>
      <UsersHeader
        addUser={() => userEventEmitter.emit("addUser", undefined)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <UsersTable
        body={filteredUsers.map((user) => (
          <UserRow
            user={user}
            deleteUser={deleteUser}
            editUser={(user) => userEventEmitter.emit("editUser", user)}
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
