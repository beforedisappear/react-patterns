import { useBoardModalContext } from "../model/use-board-modal-context.tsx";
import { Modal } from "../../../../../shared/ui/modal.tsx";
import { CardForm } from "./card-form.tsx";
import { useAddCardForm } from "../model/use-add-card-form.ts";
import { Card } from "../../../../../services/board/domain";

export const AddCardForm = ({
  createCard,
}: {
  createCard: (card: Omit<Card, "id" | "order">) => Promise<void>;
}) => {
  const { isOpen, onClose } = useBoardModalContext();
  const { formData, onChangeFormData } = useAddCardForm();
  if (!isOpen) {
    return null;
  }
  return (
    <Modal title={"Add Card"} onClose={onClose}>
      <CardForm
        onSubmit={(e) => console.log(e)}
        onCancel={onClose}
        submitText={"Add Card"}
        formData={formData}
        onInputChange={onChangeFormData}
      />
    </Modal>
  );
};
