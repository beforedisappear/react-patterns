import { useGlobalEventEmmiter } from "@/interfaces/event-emmiter";
import { useUserModal } from "../common/use-user-modal";
import { UserModalView } from "../common/user-modal-view";
import { UserForm } from "../common/user-form";
import { useCreateUserForm } from "./use-create-user-form";

export function CreateUserModal({
  createUser,
}: {
  createUser: (name: string, email: string, role: string) => Promise<void>;
}) {
  const { isCreateModalOpen, openCreateModal, closeCreateModal } =
    useUserModal();

  useGlobalEventEmmiter("createUserModal", openCreateModal);

  const { formData, handleChange, cardFormSubmit } = useCreateUserForm({
    createUser,
    onSubmit: closeCreateModal,
  });

  if (!isCreateModalOpen) return null;

  return (
    <UserModalView title={"Create User"} closeUserModal={closeCreateModal}>
      <UserForm
        submitText={"Create"}
        formData={formData}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        onCancel={closeCreateModal}
      />
    </UserModalView>
  );
}
