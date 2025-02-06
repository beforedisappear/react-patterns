import { AddUserModal, EditUserModal } from "@/features/manage";
import { UsersList } from "@/features/users";

export function UsersPage() {
  return (
    <div className="container mx-auto p-4">
      <UsersList />

      <AddUserModal />
      <EditUserModal />
    </div>
  );
}
