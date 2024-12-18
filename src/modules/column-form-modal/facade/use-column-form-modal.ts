import { Column } from "../domain.ts";
import { useColumnFormModalStore } from "../view-model/column-form-modal-store.ts";

export const useColumnFormModal = () => {
  const setIsColumnModalOpen = useColumnFormModalStore(
    ({ setIsColumnModalOpen }) => setIsColumnModalOpen,
  );

  const setEditingColumn = useColumnFormModalStore(
    ({ setEditingColumn }) => setEditingColumn,
  );

  const onAddColumnModalOpen = () => setIsColumnModalOpen(true);

  const handleEditColumnModalOpen = (column: Column) => () => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  };

  return {
    onAddColumnModalOpen,
    handleEditColumnModalOpen,
  };
};
