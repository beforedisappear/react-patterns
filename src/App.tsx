import { useStore } from "./shared/store";

import { Board } from "./modules/board";
import {
  ColumnFormModal,
  useColumnFormModal,
} from "./modules/column-form-modal";
import { CardFormModal, useCardFormModal } from "./modules/card-form-modal";

function App() {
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

  const { columns } = useStore();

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
}

export default App;
