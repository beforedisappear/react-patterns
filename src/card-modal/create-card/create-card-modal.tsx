import { useCardModalContext } from "../common/card-modal-context";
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
  const { activeColumnId, isCardModalOpen, closeCardModal } =
    useCardModalContext();

  const { formData, handleChange, cardFormSubmit } = useCreateCardForm({
    activeColumnId: activeColumnId!,
    createCard,
    onSubmit: closeCardModal,
  });

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <CardModalView title={"Create Card"} closeCardModal={closeCardModal}>
      <CreateCardForm
        submitText={"Create"}
        formData={formData}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeCardModal}
      />
    </CardModalView>
  );
}
