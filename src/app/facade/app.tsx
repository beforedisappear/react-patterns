import { useStore } from "../../shared/store";

import { useInitStore } from "../model/use-init-store.ts";

import { Board } from "../../modules/board";
import {
  ColumnFormModal,
  useColumnFormModal,
} from "../../modules/column-form-modal";
import { CardFormModal, useCardFormModal } from "../../modules/card-form-modal";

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
