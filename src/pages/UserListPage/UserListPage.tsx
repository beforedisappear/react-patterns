import { UserList } from "@/features/UserList";
import {
  UserListApiProvider,
  userListApi,
  useUserList,
} from "@/features/UserList";
import {
  AddUserModal,
  EditUserModal,
  UserModalProvider,
} from "@/features/ManageUser";

export function UserListPage() {
  const { createUser, updateUser } = useUserList();

  return (
    <UserModalProvider>
      <UserListApiProvider value={userListApi}>
        <UserList />
        <AddUserModal createUser={createUser} />
        <EditUserModal updateUser={updateUser} />
      </UserListApiProvider>
    </UserModalProvider>
  );
}
