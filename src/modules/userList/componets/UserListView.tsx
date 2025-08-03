import { useUserList } from "../hooks/useUserList";
import { useFilter } from "../hooks/useFIlter";
import { AddUserModal, useUserModalContext } from "@/modules/userModal";
import { EditUserModal } from "@/modules/userModal";
import { Search } from "@/ui/Search";
import { Button } from "@/ui/Button";
import { UserListTable } from "./UserListTable";
import { UserListTableHeadRow } from "./UserListTableHeadRow";
import { UserListTableRow } from "./UserListTableRow";
import { UserListTableRowActions } from "./UserListTableRowActions";

export function UserListView() {
  const { users, createUser, updateUser, deleteUser } = useUserList();

  const { searchQuery, setSearchQuery, filteredUsers } = useFilter(users);

  const { onOpenAddUserModal, onOpenEditUserModal } = useUserModalContext();

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <Search
          value={searchQuery}
          placeholder="Search users..."
          className="!w-64 !h-10 !p-2 !border !rounded"
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <Button onClick={onOpenAddUserModal} variant="primary">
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
                  onEdit={() => onOpenEditUserModal(user)}
                  onDelete={() => deleteUser(user.id)}
                />
              ),
            ]}
          />
        }
      />

      <AddUserModal createUser={createUser} />
      <EditUserModal updateUser={updateUser} />
    </div>
  );
}
