import { ReactNode } from "react";
import { useColumns } from "../hooks/use-columns";
import { useCards } from "../hooks/use-cards";
import { AddColumnModal, UpdateColumnModal } from "@/features/column-modal";
import { AddCardModal, UpdateCardModal } from "@/features/card-modal";

export function TodoLayout({
  columnManager,
  columnsItems,
  unasignedColumn,
}: {
  columnManager: ReactNode;
  columnsItems: ReactNode;
  unasignedColumn: ReactNode;
}) {
 const { addColumn, updateColumn, columns } = useColumns({
    shouldFetch: false,
  });
  const { createCard, updateCard } = useCards({});


  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {columnManager}

        <div className="flex gap-4 overflow-x-auto">
          {columnsItems}
          {unasignedColumn}
        </div>
      </div>
        <AddColumnModal addColumn={addColumn} />
      <UpdateColumnModal updateColumn={updateColumn} />
      <AddCardModal createCard={createCard} columns={columns} />
      <UpdateCardModal updateCard={updateCard} columns={columns} />
    </div>
  );
}
