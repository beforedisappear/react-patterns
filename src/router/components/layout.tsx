import { Outlet } from "react-router";
import { Header } from "./header";
import {
  CreateColumnModal,
  UpdateColumnModal,
  CreateCardModal,
  UpdateCardModal,
} from "@/modules/modals";
import { useColumns } from "@/modules/column";
import { useCards } from "@/modules/card";

export const Layout = () => {
  const { columns, createColumn, updateColumn } = useColumns({
    shouldFetch: false,
  });
  const { createCard, updateCard } = useCards({ shouldFetch: false });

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
    </div>
  );
};
