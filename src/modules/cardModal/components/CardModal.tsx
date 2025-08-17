import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";

import { useCardModalContext } from "../hooks/useCardModalContext";
import { useCardForm } from "../hooks/useCardForm";

import type { Card, Column } from "@/interfaces/board";

interface CardModalProps {
  columns: Column[];
  createCard: (columnId: string, title: string, description: string) => void;
  updateCard: (card: Card) => void;
}

/**
 * @deprecated
 */
export const CardModal = ({
  columns,
  createCard,
  updateCard,
}: CardModalProps) => {
  const {
    isCardModalOpen,
    editingCard,
    activeColumnId,
    setIsCardModalOpen,
    setEditingCard,
    setActiveColumnId,
  } = useCardModalContext();

  const {
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
  } = useCardForm({
    editingCard,
    activeColumnId,
  });

  return (
    <Modal
      isOpen={isCardModalOpen}
      title={editingCard ? "Edit Card" : "Add Card"}
      onClose={() => {
        setIsCardModalOpen(false);
        setEditingCard(null);
        setActiveColumnId(null);
      }}
    >
      <SimpleForm
        onSubmit={(e) => {
          e.preventDefault();
          const columnId = editingCard ? cardColumnId : activeColumnId;

          if (editingCard) {
            updateCard({
              ...editingCard,
              title: cardTitle,
              description: cardDescription,
              columnId: columnId === "" ? null : columnId,
            });
          } else {
            if (!columnId) {
              return;
            }
            createCard(columnId, cardTitle, cardDescription);
          }

          setIsCardModalOpen(false);
          setEditingCard(null);
          setActiveColumnId(null);
          setCardTitle("");
          setCardDescription("");
          setCardColumnId("");
        }}
        onCancel={() => {
          setIsCardModalOpen(false);
          setEditingCard(null);
          setActiveColumnId(null);
        }}
        title={editingCard ? "Edit Card" : "Add Card"}
        value={cardTitle}
        onChange={(e) => setCardTitle(e.target.value)}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={cardDescription}
            onChange={(e) => setCardDescription(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            rows={3}
            required
          />
        </div>

        {editingCard && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Column
            </label>
            <select
              value={cardColumnId}
              onChange={(e) => setCardColumnId(e.target.value)}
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
      </SimpleForm>
    </Modal>
  );
};
