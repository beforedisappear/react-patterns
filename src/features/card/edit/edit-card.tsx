import { Button } from "../../../shared/ui/button.tsx";
import { EditCardForm } from "./edit-card-form.tsx";
import { useEditCardForm } from "./use-edit-form.ts";
import { useEditCard } from "./use-edit-card.ts";
import { Modal, ModalTitle } from "../../../shared/ui/modal.tsx";
import { useModal } from "../../../shared/hooks/use-modal.tsx";
import { Card } from "../../../services/card";

export const EditCard = ({ card }: { card: Card }) => {
  const { getIsVisible, handleClose, handleOpen } = useModal();
  const editCard = useEditCard();
  const { formData, handleFields, handleSubmit } = useEditCardForm(
    card,
    editCard,
  );

  return (
    <>
      <Button
        variant={"flat-neutral"}
        className="w-full text-right mt-1"
        onClick={() => handleOpen("edit-card")}
      >
        Edit
      </Button>
      <Modal
        open={getIsVisible("edit-card")}
        onClose={() => handleClose("edit-card")}
        renderTitle={() => <ModalTitle text={"Edit card"} />}
      >
        <EditCardForm
          formData={formData}
          handleFields={{
            onChangeColumnId: (id) => handleFields.handleChangeColumn(id),
            onChangeInput: handleFields.handleInputChange,
            onChangeUser: handleFields.handleChangeUser,
          }}
          onSubmit={handleSubmit}
          onCancel={() => handleClose("edit-card")}
        />
      </Modal>
    </>
  );
};
