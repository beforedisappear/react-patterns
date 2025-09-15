import { UserList } from "@/features/UserList";
import { userListApi, UserListApiProvider } from "@/services/user";
import { AddUserModal, EditUserModal } from "@/features/ManageUser";

export function UserListPage() {
  return (
    <UserListApiProvider value={userListApi}>
      <UserList />
      <AddUserModal />
      <EditUserModal />
    </UserListApiProvider>
  );
}
