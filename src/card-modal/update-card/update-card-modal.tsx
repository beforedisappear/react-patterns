import { Column } from "../../hooks/use-columns";
import { UpdateCardForm } from "./update-card-form";
import { useCardModalContext } from "../common/card-modal-context";
import { CardModalView } from "../common/card-modal-view";
import { useUpdateCardForm } from "./use-update-card-form";

export function UpdateCardModal({
  columns,
  updateCard,
}: {
  columns: Column[];
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
}) {
  const { editingCard, isCardModalOpen, closeCardModal } =
    useCardModalContext();

  const { formData, handleChange, cardFormSubmit } = useUpdateCardForm({
    editingCard: editingCard!,
    onSubmit: closeCardModal,
    updateCard,
  });

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <CardModalView title={"Update Card"} closeCardModal={closeCardModal}>
      <UpdateCardForm
        submitText="Update"
        formData={formData}
        columns={columns}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeCardModal}
      />
    </CardModalView>
  );
}
