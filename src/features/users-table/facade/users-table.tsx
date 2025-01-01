import { FC } from "react";

import { useUsers, useDeleteUser } from "@/entities/users";

import { User } from "../domain";

import { useTableUsersSearch } from "../view-model/use-table-users-search";

import { Layout } from "../ui/layout";
import { AddUserAction, DeleteUserAction, EditUserAction } from "../ui/actions";
import { SearchUserInput } from "../ui/search-user-input";
import { UsersTable as UsersTableView, UserTableRow } from "../ui/table";

type UsersListProps = {
  onAddUserModalOpen: () => void;
  handleEditUserModalOpen: (user: User) => () => void;
};

export const UsersTable: FC<UsersListProps> = ({
  onAddUserModalOpen,
  handleEditUserModalOpen,
}) => {
  const users = useUsers();

  const { tableUsers, usersTableSearchInputProps } = useTableUsersSearch({
    users,
  });

  const { deleteUser } = useDeleteUser();

  return (
    <Layout
      header={
        <>
          <SearchUserInput {...usersTableSearchInputProps} />
          <AddUserAction onClick={onAddUserModalOpen} />
        </>
      }
      content={
        <UsersTableView
          rows={tableUsers.map((user) => (
            <UserTableRow
              key={user.id}
              user={user}
              actions={
                <>
                  <EditUserAction onClick={handleEditUserModalOpen(user)} />
                  <DeleteUserAction onClick={() => deleteUser(user.id)} />
                </>
              }
            />
          ))}
        ></UsersTableView>
      }
    />
  );
};
