import {
  ColumnFormModal,
  useColumnFormModal,
} from "@/features/column-form-modal";
import { Board } from "@/features/board";
import { CardFormModal, useCardFormModal } from "@/features/card-form-modal";

export const App = () => {
  const { handleEditCardModalOpen, handleAddCardModalOpen } =
    useCardFormModal();

  const { onAddColumnModalOpen, handleEditColumnModalOpen } =
    useColumnFormModal();

  return (
    <>
      <Board
        handleEditCardModalOpen={handleEditCardModalOpen}
        handleAddCardModalOpen={handleAddCardModalOpen}
        onAddColumnModalOpen={onAddColumnModalOpen}
        handleEditColumnModalOpen={handleEditColumnModalOpen}
      />
      <CardFormModal />
      <ColumnFormModal />
    </>
  );
};
