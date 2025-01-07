import {
  CreateUser,
  DeleteUser,
  EditUser,
  useLoadUsers,
  UserTable,
  useSearchUser,
} from "../../features/user";

export const UserPage = () => {
  const { users, refetchUsers } = useLoadUsers();
  const { filteredUsers, searchField } = useSearchUser(users);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <div className={"max-w-md"}>{searchField}</div>
        <CreateUser onSuccess={refetchUsers} />
      </div>
      <div className="bg-white shadow-md rounded">
        <UserTable
          users={filteredUsers}
          renderActions={(user) => (
            <>
              <EditUser user={user} onSuccess={refetchUsers} />
              <DeleteUser userId={user.id} onSuccess={refetchUsers} />
            </>
          )}
        />
      </div>
    </div>
  );
};
