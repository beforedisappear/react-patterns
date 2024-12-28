import { FC } from "react";

import { Button } from "@/shared/ui/button.tsx";
import { SearchInput } from "@/shared/ui/search-input.tsx";

import { useUsers, useDeleteUser } from "@/entities/users";

import { useTableUsersSearch } from "../view-model/use-table-users-search";

import { User } from "../domain.ts";

type UsersListProps = {
  onAddUserModalOpen: () => void;
  handleEditUserModalOpen: (user: User) => () => void;
};

export const UsersList: FC<UsersListProps> = ({
  onAddUserModalOpen,
  handleEditUserModalOpen,
}) => {
  const users = useUsers();

  const { tableUsers, usersTableSearchInputProps } = useTableUsersSearch({
    users,
  });

  const { deleteUser } = useDeleteUser();

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <SearchInput
          size={"md"}
          className={"w-auto"}
          placeholder="Search users..."
          {...usersTableSearchInputProps}
        />

        <Button variant="primary" onClick={onAddUserModalOpen}>
          Add User
        </Button>
      </div>

      <div className="bg-white shadow-md rounded">
        <table className="min-w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Role</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tableUsers.map((user) => (
              <tr key={user.id} className="border-t">
                <td className="px-6 py-4">{user.name}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">{user.role}</td>
                <td className="px-6 py-4">
                  <Button
                    variant="flat-neutral"
                    className="mr-2"
                    onClick={handleEditUserModalOpen(user)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="flat-destructive"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
