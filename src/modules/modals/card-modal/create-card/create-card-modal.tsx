import { globalEventEmmiter } from "@/interfaces/events";
import { CardModalView } from "../common/card-modal-view";
import { useCardModal } from "../common/use-card-modal";
import { CreateCardForm } from "./create-card-form";
import { useCreateCardForm } from "./use-create-card-form";

export function CreateCardModal({
  createCard,
}: {
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
}) {
  const {
    activeColumnId,
    isCreateModalOpen,
    openCreateModal,
    closeCreateModal,
  } = useCardModal();

  globalEventEmmiter.useEventEmmiter("createCardModal", openCreateModal);

  const { formData, handleChange, cardFormSubmit } = useCreateCardForm({
    activeColumnId: activeColumnId!,
    createCard,
    onSubmit: closeCreateModal,
  });

  if (!isCreateModalOpen) return null;

  return (
    <CardModalView title={"Create Card"} closeCardModal={closeCreateModal}>
      <CreateCardForm
        submitText={"Create"}
        formData={formData}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeCreateModal}
      />
    </CardModalView>
  );
}
