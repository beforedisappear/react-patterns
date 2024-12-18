import { Store } from "../../../shared/store";
import { deleteApiColumn } from "../api";

export const useDeleteColumn = ({
  setColumns,
  setCards,
  cards,
  columns,
}: Store) => {
  const deleteColumn = async (columnId: string) => {
    await deleteApiColumn(columnId);
    setColumns(columns.filter((col) => col.id !== columnId));
    setCards(
      cards.map((card) =>
        card.columnId === columnId ? { ...card, columnId: null } : card,
      ),
    );
  };

  return {
    deleteColumn,
    handleColumnDelete: (columnId: string) => () => deleteColumn(columnId),
  };
};
