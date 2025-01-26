import { useBoardModalContext } from "../model/use-board-modal-context.tsx";
import { Modal } from "../../../../../shared/ui/modal.tsx";
import { CardForm } from "./card-form.tsx";
import { useAddCardForm } from "../model/use-add-card-form.ts";
import { Card, Column } from "../../../../../services/board/domain";
import { SelectColumnField } from "../../../../../services/board/ui/select-column-field.tsx";

export const UpdateCardForm = ({
  updateCard,
  columns,
}: {
  updateCard: (card: Omit<Card, "id" | "order">) => Promise<void>;
  columns: Column[];
}) => {
  const { isOpen, onClose, cardIdInfo } = useBoardModalContext();
  const { formData, onChangeFormData } = useAddCardForm();
  if (!isOpen) {
    return null;
  }
  return (
    <Modal title={"Edit Card"} onClose={onClose}>
      <CardForm
        onSubmit={(e) => console.log(e)}
        onCancel={onClose}
        submitText={"Edit Card"}
        formData={formData}
        extra={
          <SelectColumnField
            value={cardIdInfo?.columnId}
            columns={columns}
            onChange={(e) => console.log(e)}
          />
        }
        onInputChange={onChangeFormData}
      />
    </Modal>
  );
};
