import { UserList } from "@/features/UserList";
import { userListApi, UserListApiProvider } from "@/services/user";
import {
  AddUserModal,
  EditUserModal,
  UserModalProvider,
} from "@/features/ManageUser";

export function UserListPage() {
  return (
    <UserModalProvider>
      <UserListApiProvider value={userListApi}>
        <UserList />
        <AddUserModal />
        <EditUserModal />
      </UserListApiProvider>
    </UserModalProvider>
  );
}
