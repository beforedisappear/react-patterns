import { Outlet } from "react-router-dom";
import { AppLayout } from "./app-layout";
import { Header } from "./header";
import {
  AddCardModal,
  AddColumnModal,
  EditCardModal,
  EditColumnModal,
} from "@/features/manage-group";
import { useCards, useColumns } from "@/features/board-group";

export function App() {
  const { moveCardsToUnassignedColumn, createCard, updateCard } = useCards({
    shouldFetch: false,
  });
  const { columns, createColumn, updateColumn } = useColumns({
    moveCardsToUnassignedColumn,
    shouldFetch: false,
  });

  return (
    <AppLayout>
      <Header />
      <main>
        <Outlet />
      </main>

      <AddColumnModal createColumn={createColumn} />
      <AddCardModal createCard={createCard} />
      <EditColumnModal updateColumn={updateColumn} />
      <EditCardModal updateCard={updateCard} columns={columns} />
    </AppLayout>
  );
}
