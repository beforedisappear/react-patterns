import {
  useCardModal,
  useColumnModal,
  type CardModalProps,
} from "@/modules/modal";
import { cardEventEmmiter } from "@/interfaces/card-modal-events";

import { Modal } from "../modal";
import { ButtonBlue, ButtonGray } from "../button";
import { useCardModalContext } from "../modal-context";
import { useEditCardForm } from "./use-edit-card-form";

import type { ReactNode } from "react";

export function EditCardModal({
  columns,
  updateCard,
  usersListSelect,
}: EditCardModalProps) {
  const { activeColumnId, setActiveColumnId } = useColumnModal();
  useCardModal({ activeColumnId, setActiveColumnId });

  const { isEditCardModalOpen, setIsEditCardModalOpen, cardEdit } =
    useCardModalContext();
  const { cardTitle, cardDescription, cardColumnId, cardAssign } = cardEdit;
  const {
    onSubmitCard,
    changeCardTitle,
    changeCardDescription,
    changeCardColumnId,
    changeCardAssign,
  } = useEditCardForm({
    setActiveColumnId,
    setIsEditCardModalOpen,
    cardEdit,
  });
  const closeCardModal = cardEventEmmiter.emit.bind(
    cardEventEmmiter,
    "closeCardModal",
    undefined,
  );

  if (!isEditCardModalOpen) return null;

  return (
    <Modal
      header={"Edit Card"}
      onClose={closeCardModal}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmitCard(updateCard);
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
          {usersListSelect({ changeCardAssign, cardAssign })}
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
        </>
      }
      actionButtons={
        <>
          <ButtonGray onClick={closeCardModal}>Cancel</ButtonGray>

          <ButtonBlue size="medium" type="submit">
            Update
          </ButtonBlue>
        </>
      }
    />
  );
}

type EditCardModalProps = Pick<CardModalProps, "updateCard" | "columns"> & {
  usersListSelect: (props: UsersListSelectProps) => ReactNode;
};

type UsersListSelectProps = {
  changeCardAssign: (userId: string) => void;
  cardAssign: string | null;
};
