import { Board, useCards, useColumns } from "@/features/board-group";
import {
  AddCardModal,
  AddColumnModal,
  EditCardModal,
  EditColumnModal,
} from "@/features/manage-group";

export function BoardPage() {
  const { moveCardsToUnassignedColumn, createCard, updateCard } = useCards({
    shouldFetch: false,
  });
  const { columns, createColumn, updateColumn } = useColumns({
    moveCardsToUnassignedColumn,
    shouldFetch: false,
  });
  return (
    <div className="flex gap-4 overflow-x-auto">
      <Board />

      <AddColumnModal createColumn={createColumn} />
      <AddCardModal createCard={createCard} />
      <EditColumnModal updateColumn={updateColumn} />
      <EditCardModal updateCard={updateCard} columns={columns} />
    </div>
  );
}
