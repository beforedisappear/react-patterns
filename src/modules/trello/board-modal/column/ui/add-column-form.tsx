import { Modal } from "../../../../../shared/ui/modal.tsx";
import { useColumnModalContext } from "../model/column-modal-context.tsx";

export const AddColumnForm = ({ onAddColumn }: { onAddColumn: () => void }) => {
  const { isOpen, onClose } = useColumnModalContext();
  if (!isOpen) {
    return null;
  }
  return (
    <Modal title={"Add column"} onClose={onClose}>
      hello
    </Modal>
  );
};
