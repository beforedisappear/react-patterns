import { Card, Column } from "../../interfaces";
import { ActionModalProvider } from "../actionModal";
import { useCard, useSetCard, useSetModalState } from "./editCardModalStore";
import { BaseFormModal } from "../baseFormModal";

interface EditCardModalProps {
  onUpdate: (card: Card) => void;
  columns: Column[];
}

export const EditCardModal = ({ onUpdate, columns }: EditCardModalProps) => {
  const card = useCard();
  const setCard = useSetCard();
  const setModalState = useSetModalState();

  const handleClose = () => {
    setCard(null);
  };

  const handleSubmit = () => {
    if (!card) return;

    onUpdate(card);
  };

  const handleChangeModalState = (modalState: {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
  }) => {
    setModalState(modalState);
  };

  const renderInputs = () => {
    if (!card) return null;

    return (
      <>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            value={card.title}
            onChange={(e) => setCard({ ...card, title: e.target.value })}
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
            value={card.description}
            onChange={(e) => setCard({ ...card, description: e.target.value })}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            rows={3}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Column
          </label>
          <select
            value={card.columnId || ""}
            onChange={(e) => setCard({ ...card, columnId: e.target.value })}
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
      </>
    );
  };

  return (
    <ActionModalProvider>
      <BaseFormModal
        title="Edit Card"
        onSubmit={handleSubmit}
        onClose={handleClose}
        onChangeModalState={handleChangeModalState}
      >
        {renderInputs()}
      </BaseFormModal>
    </ActionModalProvider>
  );
};
