import { useCards, useColumns } from "@/pages/todolist";
import { AddCardModal, UpdateCardModal } from "@/widgets/card-modal";
import { AddColumnModal, UpdateColumnModal } from "@/widgets/column-modal";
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
