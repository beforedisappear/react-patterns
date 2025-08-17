import { UserList } from "@/widgets/userList";
import {
  UserListApiProvider,
  userListApi,
  useUserList,
} from "@/widgets/userList";
import {
  AddUserModal,
  EditUserModal,
  UserModalProvider,
} from "@/widgets/userModal";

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
