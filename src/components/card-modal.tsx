import { FC } from "react";
import { Card, Column } from "../App";
import { useModal } from "../shared/modal/useModal";
import { Modal } from "../shared/modal/modal";

type TCardModal = {
  editingCard: Card | null;
  cardColumnId: string;
  activeColumnId: string | null;
  cardDescription: string;
  cardTitle: string;
  columns: Column[];
  setEditingCard: (value: React.SetStateAction<Card | null>) => void;
  setActiveColumnId: (value: React.SetStateAction<string | null>) => void;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  setCardTitle: (value: React.SetStateAction<string>) => void;
  setCardDescription: (value: React.SetStateAction<string>) => void;
  setCardColumnId: (value: React.SetStateAction<string>) => void;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
};

export const MODAL_CARD = "MODAL_CARD";

export const CardModal: FC<TCardModal> = ({
  editingCard,
  cardColumnId,
  activeColumnId,
  cardDescription,
  cardTitle,
  columns,
  setEditingCard,
  setActiveColumnId,
  updateCard,
  setCardTitle,
  setCardDescription,
  setCardColumnId,
  createCard,
}) => {
  const { closeModal } = useModal();

  return (
    <Modal id="MODAL_CARD">
        <div className="bg-white rounded-lg p-6 w-full max-w-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              {editingCard ? "Edit Card" : "Add Card"}
            </h2>
            <button
              onClick={() => {
                closeModal();
                setEditingCard(null);
                setActiveColumnId(null);
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const columnId = editingCard ? cardColumnId : activeColumnId;

              if (editingCard) {
                updateCard(
                  editingCard.id,
                  cardTitle,
                  cardDescription,
                  columnId === "" ? null : columnId,
                  editingCard.order,
                );
              } else {
                if (!columnId) {
                  return;
                }
                createCard(columnId, cardTitle, cardDescription);
              }

              closeModal();
              setEditingCard(null);
              setActiveColumnId(null);
              setCardTitle("");
              setCardDescription("");
              setCardColumnId("");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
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
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  closeModal();
                  setEditingCard(null);
                  setActiveColumnId(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
              >
                {editingCard ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
    </Modal>
  );
};
