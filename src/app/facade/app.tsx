import { useStore } from "@/shared/store";

import {
  ColumnFormModal,
  useColumnFormModal,
} from "@/features/column-form-modal";
import { Board } from "@/features/board";
import { CardFormModal, useCardFormModal } from "@/features/card-form-modal";

import { useInitStore } from "../model/use-init-store.ts";

export const App = () => {
  const store = useStore();

  useInitStore(store);

  const { handleEditCardModalOpen, handleAddCardModalOpen } =
    useCardFormModal();

  const { onAddColumnModalOpen, handleEditColumnModalOpen } =
    useColumnFormModal();

  const { columns } = store;

  return (
    <>
      <Board
        handleEditCardModalOpen={handleEditCardModalOpen}
        handleAddCardModalOpen={handleAddCardModalOpen}
        onAddColumnModalOpen={onAddColumnModalOpen}
        handleEditColumnModalOpen={handleEditColumnModalOpen}
      />
      <CardFormModal columns={columns} />
      <ColumnFormModal />
    </>
  );
};
