import { useColumnModalContext } from "../hooks/useColumnModalContext";
import { useColumnAddForm } from "../hooks/useColumnAddForm";

import { Modal } from "../../../ui/Modal";
import { SimpleForm } from "../../../ui/SimpleForm";

interface AddColumnModalProps {
  createColumn: (title: string) => void;
}

export const AddColumnModal = ({ createColumn }: AddColumnModalProps) => {
  const { isColumnModalOpen, onCloseAddColumnModal } = useColumnModalContext();

  const { columnTitle, handleColumnTitleChange, resetForm } =
    useColumnAddForm();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createColumn(columnTitle);
    onCloseAddColumnModal();
    resetForm();
  };

  return (
    <Modal
      isOpen={isColumnModalOpen}
      title="Add Column"
      onClose={onCloseAddColumnModal}
    >
      <SimpleForm
        onSubmit={handleSubmit}
        onCancel={onCloseAddColumnModal}
        title="Add Column"
        value={columnTitle}
        onChange={handleColumnTitleChange}
      />
    </Modal>
  );
};
