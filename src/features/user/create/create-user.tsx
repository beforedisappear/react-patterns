import { useModal } from "../../../shared/hooks/use-modal.tsx";
import { Modal, ModalTitle } from "../../../shared/ui/modal.tsx";
import { UserForm } from "../../../services/user";
import { useCreateUser } from "./use-create-user.ts";
import { Button } from "../../../shared/ui/button.tsx";

const modalEventId = "createUser";

export const CreateUser = ({ onSuccess }: { onSuccess: () => void }) => {
  const modal = useModal();
  const { formData, resetFormData, handleInputChange, handleSubmit } =
    useCreateUser(() => {
      modal.handleClose(modalEventId);
      onSuccess?.();
    });

  return (
    <>
      <Button onClick={() => modal.handleOpen(modalEventId)}>Add user</Button>
      <Modal
        open={modal.getIsVisible(modalEventId)}
        onClose={() => modal.handleClose(modalEventId)}
        renderTitle={() => <ModalTitle text={"Add user"} />}
      >
        <UserForm
          submitText={"Add user"}
          formData={formData}
          handleInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onCancel={() => {
            modal.handleClose(modalEventId);
            resetFormData();
          }}
        />
      </Modal>
    </>
  );
};
