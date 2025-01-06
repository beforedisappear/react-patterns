import { useContext } from "react";
import { Modal } from "../../components/modals/modal";
import { ModalContent } from "../../components/modals/modal-content";
import { ModalForm } from "../../components/modals/modal-form";
import { ModalFormActions } from "../../components/modals/modal-form-actions";
import { ModalHeader } from "../../components/modals/modal-header";
import { useColumnForm } from "../hooks/use-column-form";
import { ColumnModalContext } from "./column-modal-context";

export function ColumnModal({
  createColumn,
  updateColumn,
}: {
  createColumn: (title: string) => void;
  updateColumn: (id: string, title: string, order: number) => void;
}) {
  const context = useContext(ColumnModalContext);
  if (!context) {
    throw new Error(
      "ColumnModalContext must be used within a ColumnModalProvider",
    );
  }

  const { editingColumn, isColumnModalOpen, closeColumnModal } = context;

  const { formData, handleChange, formSubmit } = useColumnForm({
    editingColumn,
    closeColumnModal,
    createColumn,
    updateColumn,
  });

  if (!isColumnModalOpen) {
    return null;
  }

  return (
    <Modal>
      <ModalContent
        modalHeader={
          <ModalHeader
            title={editingColumn ? "Edit Column" : "Add Column"}
            handleClose={closeColumnModal}
          />
        }
        modalForm={
          <ModalForm
            handleFormSubmit={formSubmit}
            formFields={
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Title
                </label>
                <input
                  type="text"
                  name="columnTitle"
                  value={formData.columnTitle}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                  required
                  autoFocus
                />
              </div>
            }
            formActions={
              <ModalFormActions
                isEditing={!!editingColumn}
                handleClose={closeColumnModal}
              />
            }
          />
        }
      />
    </Modal>
  );
}
