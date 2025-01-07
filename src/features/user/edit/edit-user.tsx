import { useModal } from "../../../shared/hooks/use-modal.tsx";
import { Modal, ModalTitle } from "../../../shared/ui/modal.tsx";
import { UserForm } from "../../../services/user";
import { useEditUser } from "./use-edit-user.ts";
import { Button } from "../../../shared/ui/button.tsx";
import { User } from "../../../services/user";

const modalEventId = "editUser";

export const EditUser = ({
  user,
  onSuccess,
}: {
  user: User;
  onSuccess?: () => void;
}) => {
  const modal = useModal();
  const { formData, resetFormData, handleInputChange, handleSubmit } =
    useEditUser(user, () => {
      modal.handleClose(modalEventId);
      onSuccess?.();
    });

  return (
    <>
      <Button
        variant={"flat-neutral"}
        onClick={() => modal.handleOpen(modalEventId)}
      >
        Edit
      </Button>
      <Modal
        open={modal.getIsVisible(modalEventId)}
        onClose={() => modal.handleClose(modalEventId)}
        renderTitle={() => <ModalTitle text={"Update user"} />}
      >
        <UserForm
          submitText={"Update user"}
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
