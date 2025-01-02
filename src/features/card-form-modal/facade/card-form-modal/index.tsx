import { FC } from "react";

import { Modal } from "@/shared/ui/modal";

import { useUsers } from "@/entities/users";
import { useBoardStoreColumns } from "@/entities/board";

import { getInitialData } from "../../view-model/get-initial-data";
import { useCardFormModalStore } from "../../view-model/use-card-form-modal-store";

import { CardForm } from "./card-form";
import { useCardFormSubmit } from "./use-card-form-submit";

export const CardFormModal: FC = () => {
  const users = useUsers();
  const columns = useBoardStoreColumns();

  const { isCardModalOpen, onClose, editingCard, activeColumnId } =
    useCardFormModalStore();

  const submit = useCardFormSubmit(editingCard, activeColumnId);

  return (
    <Modal
      isOpen={isCardModalOpen}
      title={editingCard ? "Edit Card" : "Add Card"}
      onClose={onClose}
    >
      <CardForm
        isEdit={!!editingCard}
        initialData={getInitialData(editingCard, activeColumnId)}
        columns={columns}
        users={users}
        submit={submit}
        cancel={onClose}
        onSuccess={onClose}
      />
    </Modal>
  );
};
