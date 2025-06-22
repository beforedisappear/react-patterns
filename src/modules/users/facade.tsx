import { useState } from "react";
import { globalEventEmmiter } from "@/interfaces/event-emmiter";
import { Root } from "@/shared/ui/root";
import { HeaderLayout } from "@/shared/ui/header-layout";
import { HeaderActions } from "./components/header-actions";
import { HeaderSearch } from "./components/header-search";
import { UserTable } from "./components/user-table";
import { TableHeader } from "./components/table-header";
import { TableBody } from "./components/table-body";
import { useUser } from "./hooks/use-user";
import { UserContent } from "./components/user-content";
import { type User } from "./hooks/use-user";
import { UsersListSelect } from "./features/users-list-select";

export function Facade() {
  const [searchQuery, setSearchQuery] = useState("");
  const handleUserSearch = (query: string) => setSearchQuery(query);

  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const handleUserSelect = (user: User) => setSelectedUserId(user.id);

  const { filteredUsers, deleteUser } = useUser({
    searchQuery,
  });

  const handleCreateUserModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "createUserModal",
  );
  const handleEditUserModalOpen = globalEventEmmiter.emit.bind(
    globalEventEmmiter,
    "editUserModal",
  );

  return (
    <Root>
      <HeaderLayout
        headerSearch={
          <HeaderSearch searchQuery={searchQuery} onSearch={handleUserSearch} />
        }
        headerActions={
          <HeaderActions
            onCreateUser={handleCreateUserModalOpen}
            actionText="Add User"
          />
        }
      />

      <UserContent>
        <UsersListSelect
          onSelect={handleUserSelect}
          selectedUserId={selectedUserId}
        />

        <UserTable
          tableHeader={<TableHeader />}
          tableBody={
            <TableBody
              users={filteredUsers}
              onEditUser={handleEditUserModalOpen}
              onDeleteUser={deleteUser}
            />
          }
        />
      </UserContent>
    </Root>
  );
}
