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

  const {
    isCardModalOpen,
    handleEditCardModalOpen,
    handleAddCardModalOpen,
    ...cardFormModalProps
  } = useCardFormModal();

  const {
    isColumnModalOpen,
    onAddColumnModalOpen,
    handleEditColumnModalOpen,
    ...columnFormModalProps
  } = useColumnFormModal();

  const { columns } = store;

  return (
    <>
      <Board
        handleEditCardModalOpen={handleEditCardModalOpen}
        handleAddCardModalOpen={handleAddCardModalOpen}
        onAddColumnModalOpen={onAddColumnModalOpen}
        handleEditColumnModalOpen={handleEditColumnModalOpen}
      />
      <CardFormModal
        columns={columns}
        isOpen={isCardModalOpen}
        {...cardFormModalProps}
      />
      <ColumnFormModal isOpen={isColumnModalOpen} {...columnFormModalProps} />
    </>
  );
};
