import { useState } from "react";
import { UsersTableActions } from "./users-table-actions";
import { UsersHeader } from "./users-header";
import { UsersTable } from "./users-table";

import { AddUserModal, EditUserModal } from "@/modules/modals";
import { useUsers } from "../hooks/use-users";
import { globalEventEmitter } from "@/interfaces/event-emitter";
// import { useGlobalModalContext } from "@/interfaces/global-modal.context";

export function UsersList() {
  const [searchQuery, setSearchQuery] = useState("");

  const { users, createUser, deleteUser, updateUser } = useUsers();

  // const { openAddUserModal, openEditUserModal } = useGlobalModalContext();

  const openAddUserModal = globalEventEmitter.emit.bind(
    globalEventEmitter,
    "openAddUserModal",
  );
  const openEditUserModal = globalEventEmitter.emit.bind(
    globalEventEmitter,
    "openEditUserModal",
  );

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="container mx-auto p-4">
      <UsersHeader
        q={searchQuery}
        onChangeQ={setSearchQuery}
        onAddUser={openAddUserModal}
      />

      <UsersTable
        filteredUsers={filteredUsers}
        tableActions={(user) => (
          <UsersTableActions
            onDelete={() => deleteUser(user.id)}
            onEdit={() => openEditUserModal(user)}
          />
        )}
      />

      <AddUserModal createUser={createUser} />
      <EditUserModal updateUser={updateUser} />
    </div>
  );
}
