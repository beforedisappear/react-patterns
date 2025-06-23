import { Column } from "../../shared/types";
import { UpdateCardForm } from "./update-card-form";
import { CardModalView } from "../common/card-modal-view";
import { useUpdateCardForm } from "./use-update-card-form";
import { useCardModal } from "../common/use-card-modal";
import { globalEventEmmiter } from "@/interfaces/events";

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
  const { editingCard, isEditModalOpen, openEditModal, closeEditModal } =
    useCardModal();

  globalEventEmmiter.useEventEmmiter("editCardModal", openEditModal);

  const { formData, handleChange, cardFormSubmit } = useUpdateCardForm({
    editingCard: editingCard!,
    updateCard,
    onSubmit: closeEditModal,
  });

  if (!isEditModalOpen) return null;

  return (
    <CardModalView title={"Update Card"} closeCardModal={closeEditModal}>
      <UpdateCardForm
        submitText="Update"
        formData={formData}
        columns={columns}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeEditModal}
      />
    </CardModalView>
  );
}
