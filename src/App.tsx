import { useStore } from "./shared/store";

import { Board } from "./modules/board";
import { CardFormModal, useCardFormModal } from "./modules/card-form-modal";

function App() {
  const {
    isCardModalOpen,
    handleEditCardModalOpen,
    handleAddCardModalOpen,
    ...cardFormModalProps
  } = useCardFormModal();

  const { columns } = useStore();

  return (
    <>
      <Board
        handleEditCardModalOpen={handleEditCardModalOpen}
        handleAddCardModalOpen={handleAddCardModalOpen}
      />
      <CardFormModal
        columns={columns}
        isOpen={isCardModalOpen}
        {...cardFormModalProps}
      />
    </>
  );
}

export default App;
