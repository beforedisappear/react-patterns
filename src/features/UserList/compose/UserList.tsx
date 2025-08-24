import { UserListTable } from "../ui/UserListTable";
import { UserListTableHeadRow } from "../ui/UserListTableHeadRow";
import { UserListTableRows } from "../ui/UserListTableRows";
import { UserListTableRowActions } from "../ui/UserListTableRowActions";
import { UserListHeader } from "../ui/UserListHeader";
import { UserListLayout } from "../ui/UsetListLayout";

import { useUserList } from "@/services/user";
import { useFilter } from "../model/useFilter";

import { globalEventEmmiter } from "@/kernel/events";

export function UserList() {
  const { users, deleteUser } = useUserList();

  const { searchQuery, setSearchQuery, filteredUsers } = useFilter(users);

  return (
    <UserListLayout
      header={
        <UserListHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      }
    >
      <UserListTable
        head={
          <UserListTableHeadRow rows={["Name", "Email", "Role", "Actions"]} />
        }
        body={
          <UserListTableRows
            users={filteredUsers}
            renderCell={[
              (user) => <>{user.name}</>,
              (user) => <>{user.email}</>,
              (user) => <>{user.role}</>,
              (user) => (
                <UserListTableRowActions
                  onEdit={() =>
                    globalEventEmmiter.emit("openEditUserModal", user)
                  }
                  onDelete={() => deleteUser(user.id)}
                />
              ),
            ]}
          />
        }
      />
    </UserListLayout>
  );
}
