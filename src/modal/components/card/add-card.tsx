import { useCardModalContext } from "../modal-context";
import { Modal } from "../modal";
import { ButtonBlue, ButtonGray } from "../button";
import { useAddCardForm } from "./use-add-card-form";
import { UsersListSelect } from "@/users";

import type { CardModalProps } from "@/modal";

export function AddCardModal({
  createCard,

  activeColumnId,
  setActiveColumnId,
}: Omit<CardModalProps, "columns" | "updateCard">) {
  const {
    isCreateCardModalOpen,
    closeCardModal,
    setIsCreateCardModalOpen,
    cardEdit,
  } = useCardModalContext();
  const { cardTitle, cardDescription, cardAssign } = cardEdit;
  const { onSubmitCard, changeCardTitle, changeCardDescription, changeCardAssign } =
    useAddCardForm({
      activeColumnId,
      setActiveColumnId,
      setIsCreateCardModalOpen,
      cardEdit,
    });

  if (!isCreateCardModalOpen) return null;

  return (
    <Modal
      header={"Add Card"}
      onClose={closeCardModal}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmitCard(createCard);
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
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Assignee
            </label>
            <div className="mt-1">
              <UsersListSelect
                onSelect={changeCardAssign}
                selectedUserId={cardAssign ?? ""}
              />
            </div>
          </div>
        </>
      }
      actionButtons={
        <>
          <ButtonGray onClick={closeCardModal}>Cancel</ButtonGray>

          <ButtonBlue size="medium" type="submit">
            Create
          </ButtonBlue>
        </>
      }
    />
  );
}
