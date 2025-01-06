import { useContext } from "react";
import { Modal } from "../../components/modals/modal";
import { ModalContent } from "../../components/modals/modal-content";
import { ModalForm } from "../../components/modals/modal-form";
import { ModalFormActions } from "../../components/modals/modal-form-actions";
import { ModalHeader } from "../../components/modals/modal-header";
import { Column } from "../../hooks/use-columns";
import { CardModalContext } from "./card-modal-context";
import { useCardForm } from "../hooks/use-card-form";

export function CardModal({
  columns,
  createCard,
  updateCard,
}: {
  columns: Column[];
  createCard: (columnId: string, title: string, description: string) => void;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => void;
}) {
  const context = useContext(CardModalContext);

  if (!context) {
    throw new Error("CardModalContext must be used within a CardModalProvider");
  }

  const { editingCard, activeColumnId, isCardModalOpen, closeCardModal } =
    context;

  const { formData, handleChange, cardFormSubmit } = useCardForm({
    editingCard,
    activeColumnId,
    closeCardModal,
    createCard,
    updateCard,
  });

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <Modal>
      <ModalContent
        modalHeader={
          <ModalHeader
            title={editingCard ? "Edit Card" : "Add Card"}
            handleClose={closeCardModal}
          />
        }
        modalForm={
          <ModalForm
            formFields={
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    name="cardTitle"
                    value={formData.cardTitle}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    required
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    name="cardDescription"
                    value={formData.cardDescription}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    rows={3}
                    required
                  />
                </div>

                {editingCard !== null && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Column
                    </label>
                    <select
                      name="cardColumnId"
                      value={formData.cardColumnId}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    >
                      <option value="">No Column</option>
                      {columns.map((column) => (
                        <option key={column.id} value={column.id}>
                          {column.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </>
            }
            formActions={
              <ModalFormActions
                isEditing={!!editingCard}
                handleClose={closeCardModal}
              />
            }
            handleFormSubmit={cardFormSubmit}
          />
        }
      />
    </Modal>
  );
}
