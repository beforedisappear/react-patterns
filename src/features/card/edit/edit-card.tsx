import { Button } from "../../../shared/ui/button.tsx";
import { EditCardForm } from "./edit-card-form.tsx";
import { useEditCardForm } from "./use-edit-form.ts";
import { useEditCard } from "./use-edit-card.ts";
import { Modal, ModalTitle } from "../../../shared/ui/modal.tsx";
import { useModal } from "../../../shared/hooks/use-modal.tsx";

type EditCardProps = {
  id: string;
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

export const EditCard = ({
  id,
  title,
  description,
  columnId,
  order,
}: EditCardProps) => {
  const { getIsVisible, handleClose, handleOpen } = useModal();
  const editCard = useEditCard();
  const { formData, handleFields, handleSubmit } = useEditCardForm(
    {
      id,
      title,
      description,
      columnId,
      order,
    },
    editCard,
  );

  return (
    <>
      <Button
        onClick={() => handleOpen("edit-card")}
        variant={"flat-neutral"}
        className="w-full text-right mt-1"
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
          }}
          onSubmit={handleSubmit}
          onCancel={() => handleClose("edit-card")}
        />
      </Modal>
    </>
  );
};
