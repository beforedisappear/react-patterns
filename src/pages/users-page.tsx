import { AddUserModal, EditUserModal } from "@/features/manage-group";
import { useUsers, UsersList } from "@/features/users-group";

export function UsersPage() {
  const { createUser, updateUser } = useUsers({
    shouldFetch: false,
  });

  return (
    <div className="container mx-auto p-4">
      <UsersList />

      <AddUserModal createUser={createUser} />
      <EditUserModal updateUser={updateUser} />
    </div>
  );
}
