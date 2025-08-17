import { Search } from "@/shared/ui/Search";
import { Button } from "@/shared/ui/Button";
import { UserListTable } from "./UserListTable";
import { UserListTableHeadRow } from "./UserListTableHeadRow";
import { UserListTableRow } from "./UserListTableRow";
import { UserListTableRowActions } from "./UserListTableRowActions";

import { useUserList } from "../hooks/useUserList";
import { useFilter } from "../hooks/useFilter";

import { globalEventEmmiter } from "@/interfaces/event";

export function UserList() {
  const { users, deleteUser } = useUserList();

  const { searchQuery, setSearchQuery, filteredUsers } = useFilter(users);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <Search
          value={searchQuery}
          placeholder="Search users..."
          className="!w-64 !h-10 !p-2 !border !rounded"
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <Button
          onClick={() => globalEventEmmiter.emit("openAddUserModal")}
          variant="primary"
        >
          Add User
        </Button>
      </div>

      <UserListTable
        head={
          <UserListTableHeadRow rows={["Name", "Email", "Role", "Actions"]} />
        }
        body={
          <UserListTableRow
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
    </div>
  );
}
