import { Modal } from "../../../components/Modal";
import { Form } from "../../../components/Form";
import { useColumnModalContext } from "../hooks/useColumnModalContext";
import { useColumnForm } from "../hooks/useColumnForm";

interface ColumnModalProps {
  createColumn: (title: string) => void;
  updateColumn: (id: string, title: string, order: number) => void;
}

export const ColumnModal = ({
  createColumn,
  updateColumn,
}: ColumnModalProps) => {
  const {
    isColumnModalOpen,
    editingColumn,
    setIsColumnModalOpen,
    setEditingColumn,
  } = useColumnModalContext();

  const { columnTitle, setColumnTitle } = useColumnForm({
    editingColumn,
  });

  return (
    <Modal
      isOpen={isColumnModalOpen}
      title={editingColumn ? "Edit Column" : "Add Column"}
      onClose={() => {
        setIsColumnModalOpen(false);
        setEditingColumn(null);
      }}
    >
      <Form
        onSubmit={(e) => {
          e.preventDefault();
          if (editingColumn) {
            updateColumn(editingColumn.id, columnTitle, editingColumn.order);
          } else {
            createColumn(columnTitle);
          }
          setIsColumnModalOpen(false);
          setEditingColumn(null);
          setColumnTitle("");
        }}
        onCancel={() => {
          setIsColumnModalOpen(false);
          setEditingColumn(null);
        }}
        title={editingColumn ? "Edit Column" : "Add Column"}
        value={columnTitle}
        onChange={(e) => setColumnTitle(e.target.value)}
      />
    </Modal>
  );
};
