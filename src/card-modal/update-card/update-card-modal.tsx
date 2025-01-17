import { Column } from "../../hooks/use-columns";
import { UpdateCardForm } from "./update-card-form";
import { CardModalView } from "../common/card-modal-view";
import { useUpdateCardForm } from "./use-update-card-form";
import { useModalsContext } from "../../hooks/modals-context";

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
  const { editingCard, isEditCardModalOpen, closeEditCardModal } =
    useModalsContext();

  const { formData, handleChange, cardFormSubmit } = useUpdateCardForm({
    editingCard: editingCard!,
    updateCard,
    onSubmit: closeEditCardModal,
  });

  if (!isEditCardModalOpen) return null;

  return (
    <CardModalView title={"Update Card"} closeCardModal={closeEditCardModal}>
      <UpdateCardForm
        submitText="Update"
        formData={formData}
        columns={columns}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeEditCardModal}
      />
    </CardModalView>
  );
}
