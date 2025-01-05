import { Modal, ModalTitle } from "../../../shared/ui/modal.tsx";
import { CreateCardForm } from "./create-card-form.tsx";
import { useCreateCardForm } from "./use-create-form.ts";
import { useCreateCard } from "./use-create-card.ts";
import { Button } from "../../../shared/ui/button.tsx";
import { useModal } from "../../../shared/hooks/use-modal.tsx";

type CreateCardProps = {
  columnId: string;
  order: number;
  onSuccess?: () => void;
};

export const CreateCard = ({ columnId, order, onSuccess }: CreateCardProps) => {
  const { getIsVisible, handleClose, handleOpen } = useModal();
  const createCard = useCreateCard();
  const { formData, handleInputChange, handleSubmit } = useCreateCardForm(
    columnId,
    order,
    createCard,
    () => {
      handleClose("create-card");
      onSuccess?.();
    },
  );

  return (
    <>
      <Button onClick={() => handleOpen("create-card")}>+ Add Card</Button>
      <Modal
        open={getIsVisible("create-card")}
        onClose={() => handleClose("create-card")}
        renderTitle={() => <ModalTitle text={"Add card"} />}
      >
        <CreateCardForm
          formData={formData}
          onChangeInput={handleInputChange}
          onSubmit={handleSubmit}
          onCancel={() => handleClose("create-card")}
        />
      </Modal>
    </>
  );
};
