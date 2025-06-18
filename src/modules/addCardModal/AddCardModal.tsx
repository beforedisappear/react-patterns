import { useState } from "react";
import { useColumnId, useSetModalState } from "./addCardModalStore";
import type { Card } from "../../interfaces";
import { ActionModalProvider } from "../actionModal";
import { BaseFormModal } from "../baseFormModal";

const INITIAL_STATE = { description: "", title: "" };

interface AddCardModalProps {
  onAddCard: (
    card: Pick<Card, "title" | "description"> & { columnId: Card["columnId"] },
  ) => void;
}

export const AddCardModal = ({ onAddCard }: AddCardModalProps) => {
  const setModalState = useSetModalState();
  const columnId = useColumnId();

  const [cardState, setCardState] = useState<{
    title: Card["title"];
    description: Card["description"];
  }>({ title: "", description: "" });

  const handleClose = () => {
    setCardState(INITIAL_STATE);
  };

  const handleChangeModalState = (modalState: {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
  }) => {
    setModalState(modalState);
  };

  const handleSubmit = () => {
    if (!columnId) {
      return;
    }

    onAddCard({ ...cardState, columnId });
  };

  const inputs = (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={cardState.title}
          onChange={(e) =>
            setCardState((prev) => ({
              title: e.target.value,
              description: prev.description,
            }))
          }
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
          value={cardState.description}
          onChange={(e) =>
            setCardState((prev) => ({
              title: prev.title,
              description: e.target.value,
            }))
          }
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>
    </>
  );

  return (
    <ActionModalProvider>
      <BaseFormModal
        title="Add Card"
        onSubmit={handleSubmit}
        onClose={handleClose}
        onChangeModalState={handleChangeModalState}
      >
        {inputs}
      </BaseFormModal>
    </ActionModalProvider>
  );
};
