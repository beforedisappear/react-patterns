import { UserList } from "@/modules/userList";
import {
  UserListApiProvider,
  userListApi,
  useUserList,
} from "@/modules/userList";
import {
  AddUserModal,
  EditUserModal,
  UserModalProvider,
} from "@/modules/userModal";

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
