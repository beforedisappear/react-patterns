import { useCardForm } from "../hooks";

import { useCardModalContext } from "./modal-context";
import { Modal } from "./modal";

import type { Column } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";
import { ButtonBlue, ButtonGray } from "../../components/button";

export function CardModal({
  columns,
  createCard,
  updateCard,
  activeColumnId,
  setActiveColumnId,
}: CardModalProps) {
  const { isCardModalOpen, closeCardModal, setIsCardModalOpen, cardEdit } =
    useCardModalContext();
  const { editingCard, cardTitle, cardDescription, cardColumnId } = cardEdit;

  const {
    onSubmitCard,
    changeCardTitle,
    changeCardDescription,
    changeCardColumnId,
  } = useCardForm({
    activeColumnId,
    setActiveColumnId,
    setIsCardModalOpen,
    cardEdit,
  });

  if (!isCardModalOpen) return null;

  return (
    <Modal
      header={editingCard ? "Edit Card" : "Add Card"}
      onClose={closeCardModal}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmitCard(updateCard, createCard);
      }}
      body={
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              value={cardTitle}
              onChange={changeCardTitle}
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
              onChange={changeCardDescription}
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
                onChange={changeCardColumnId}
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
      actionButtons={
        <>
          <ButtonGray onClick={closeCardModal}>Cancel</ButtonGray>

          <ButtonBlue size="medium" type="submit">
            {editingCard ? "Update" : "Create"}
          </ButtonBlue>
        </>
      }
    />
  );
}

export type CardModalProps = {
  columns: Column[];
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  activeColumnId: string | null;
  setActiveColumnId: Dispatch<SetStateAction<string | null>>;
};
