import { globalEventEmmiter } from "@/interfaces/events";
import { useUserModal } from "../common/use-user-modal";
import { UserModalView } from "../common/user-modal-view";
import { UserForm } from "../common/user-form";
import { useUpdateUserForm } from "./use-update-user-form";

export function UpdateUserModal({
  updateUser,
}: {
  updateUser: (
    id: string,
    name: string,
    email: string,
    role: string,
  ) => Promise<void>;
}) {
  const { editingUser, isEditModalOpen, openEditModal, closeEditModal } =
    useUserModal();

  globalEventEmmiter.useEventEmmiter("editUserModal", openEditModal);

  const { formData, handleChange, cardFormSubmit } = useUpdateUserForm({
    updateUser,
    onSubmit: closeEditModal,
    editingUser: editingUser!,
  });

  if (!isEditModalOpen) return null;

  return (
    <UserModalView title={"Update User"} closeUserModal={closeEditModal}>
      <UserForm
        submitText={"Update"}
        formData={formData}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeEditModal}
      />
    </UserModalView>
  );
}
