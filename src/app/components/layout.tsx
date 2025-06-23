import { Outlet } from "react-router";
import { Header } from "./header";
import {
  CreateColumnModal,
  UpdateColumnModal,
  CreateCardModal,
  UpdateCardModal,
  CreateUserModal,
  UpdateUserModal,
} from "@/modules/modals";
import { useColumns, useCards } from "@/modules/board";
import { useUser } from "@/modules/users";

export const Layout = () => {
  const { columns, createColumn, updateColumn } = useColumns({
    shouldFetch: false,
  });
  const { createCard, updateCard } = useCards({ shouldFetch: false });
  const { createUser, updateUser } = useUser({
    searchQuery: "",
    shouldFetch: false,
  });

  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>

      <CreateColumnModal createColumn={createColumn} />
      <UpdateColumnModal updateColumn={updateColumn} />
      <CreateCardModal createCard={createCard} />
      <UpdateCardModal columns={columns} updateCard={updateCard} />
      <CreateUserModal createUser={createUser} />
      <UpdateUserModal updateUser={updateUser} />
    </div>
  );
};
