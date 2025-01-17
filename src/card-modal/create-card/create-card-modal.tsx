import { useModalsContext } from "../../hooks/modals-context";
import { CardModalView } from "../common/card-modal-view";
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
  const { activeColumnId, isCreateCardModalOpen, closeCreateCardModal } =
    useModalsContext();

  const { formData, handleChange, cardFormSubmit } = useCreateCardForm({
    activeColumnId: activeColumnId!,
    createCard,
    onSubmit: closeCreateCardModal,
  });

  if (!isCreateCardModalOpen) return null;

  return (
    <CardModalView title={"Create Card"} closeCardModal={closeCreateCardModal}>
      <CreateCardForm
        submitText={"Create"}
        formData={formData}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeCreateCardModal}
      />
    </CardModalView>
  );
}
