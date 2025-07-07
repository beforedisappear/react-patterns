import { AddCardModal, UpdateCardModal } from "@/modules/card-modal";
import { AddColumnModal, UpdateColumnModal } from "@/modules/column-modal";
import { useCards, useColumns } from "@/modules/todolist";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  const { addColumn, updateColumn, columns } = useColumns({
    shouldFetch: false,
  });
  const { createCard, updateCard } = useCards({});

  return (
    <>
      <main>
        <Outlet />
      </main>
      <AddColumnModal addColumn={addColumn} />
      <UpdateColumnModal updateColumn={updateColumn} />
      <AddCardModal createCard={createCard} columns={columns} />
      <UpdateCardModal updateCard={updateCard} columns={columns} />
    </>
  );
};
