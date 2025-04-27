import { useUserModalContext } from "../modal-context";
import { UserModal } from "../modal";

import type { UserModalProps } from "../../../shared/types";

import {
  ButtonBlueSecondary,
  ButtonGraySecondary,
} from "../../../components/button";
import { useEditUserForm } from "./use-edit-user-form";

export function EditUserModal({
  updateUser,
}: Omit<UserModalProps, "createUser">) {
  const {
    isEditUserModalOpen,
    closeUserModal,
    setIsEditUserModalOpen,
    userEdit,
  } = useUserModalContext();

  const { email, name, role } = userEdit;

  const { onSubmitUser, changeUserEmail, changeUserName, changeUserRole } =
    useEditUserForm({
      setIsEditUserModalOpen,
      userEdit,
    });
    console.log('🎸 ~ isEditUserModalOpen:', isEditUserModalOpen,changeUserEmail, changeUserName, changeUserRole)
  if (!isEditUserModalOpen) return null;

  return (
    <UserModal
      header={"Edit User"}
      body={
        <>
          <input
            type="text"
            placeholder="Name"
            className="w-full p-2 mb-2 border rounded"
            value={name}
            onChange={changeUserName}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 mb-2 border rounded"
            value={email}
            onChange={changeUserEmail}
          />
          <input
            type="text"
            placeholder="Role"
            className="w-full p-2 mb-4 border rounded"
            value={role}
            onChange={changeUserRole}
          />
        </>
      }
      actionButtons={
        <>
          <ButtonGraySecondary onClick={closeUserModal}>
            Cancel
          </ButtonGraySecondary>

          <ButtonBlueSecondary onClick={() => onSubmitUser(updateUser)}>
            Update
          </ButtonBlueSecondary>
        </>
      }
    />
  );
}
  
