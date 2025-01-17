import { useFormCard } from "./hooks/use-form-card";
import { useFormColumn } from "./hooks/use-form-column";
import { useContext } from "react";
import { modalContext } from "./components/modal-contex";
import { ModalTemplate } from "./components/ModalTemplate";
import { Column } from "../hooks/use-columns";
import { Card } from "../hooks/use-cards";

export const Modal = ({
  columns,
  updateCard,
  createCard,
  createColumn,
  updateColumn,
}: {
  columns: Column[];
  updateCard: (card: Card) => void;
  createCard: (
    columnId: Card["columnId"],
    card: Omit<Card, "id" | "order">,
  ) => void;
  createColumn: (title: string) => void;
  updateColumn: (id: string, title: string, order: number) => void;
}) => {
  const context = useContext(modalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  const {
    editingCard,
    closeCardModal,
    closeColumnModal,
    isCardModalOpen,
    activeColumnId,
    editingColumn,
    isColumnModalOpen,
  } = context;

  const { handleCardSubmit, cardFormData, handleInputCardChange } = useFormCard(
    {
      updateCard,
      createCard,
      editingCard,
      activeColumnId,
    },
  );

  const { columnFormData, handleColumnSubmit, handleInputColumnChange } =
    useFormColumn({ editingColumn, createColumn, updateColumn });

  if (!isColumnModalOpen && !isCardModalOpen) return null;
  return (
    <>
      {isColumnModalOpen && (
        <ModalTemplate
          title={editingColumn ? "Edit Column" : "Add Column"}
          onClose={() => closeColumnModal()}
        >
          <form
            onSubmit={(e) => {
              handleColumnSubmit(e);
              closeColumnModal();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={columnFormData.title}
                onChange={handleInputColumnChange}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                required
                autoFocus
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => closeColumnModal()}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
              >
                {editingColumn ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </ModalTemplate>
      )}

      {isCardModalOpen && (
        <ModalTemplate
          title={editingCard ? "Edit Card" : "Add Card"}
          onClose={() => closeCardModal()}
        >
          <form
            onSubmit={(e) => {
              handleCardSubmit(e);
              closeCardModal();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={cardFormData.title}
                onChange={handleInputCardChange}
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
                name="description"
                value={cardFormData.description}
                onChange={handleInputCardChange}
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
                  name="columnId"
                  value={cardFormData.columnId || ""}
                  onChange={handleInputCardChange}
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
                onClick={() => closeCardModal()}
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
        </ModalTemplate>
      )}
    </>
  );
};
