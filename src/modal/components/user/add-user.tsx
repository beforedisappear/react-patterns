import { useUserModalContext } from "../modal-context";
import { UserModal } from "../modal";

import type { UserModalProps } from "../../../shared/types";

import {
  ButtonBlueSecondary,
  ButtonGraySecondary,
} from "../../../components/button";
import { useAddUserForm } from "./use-add-user-form";

export function AddUserModal({
  createUser,
}: Omit<UserModalProps, "updateUser">) {
  const {
    isCreateUserModalOpen,
    closeUserModal,
    setIsCreateUserModalOpen,
    userEdit,
  } = useUserModalContext();
  
  const { email, name, role } = userEdit;

  const { onSubmitUser, changeUserEmail, changeUserName, changeUserRole } =
    useAddUserForm({
      setIsCreateUserModalOpen,
      userEdit,
    });

  if (!isCreateUserModalOpen) return null;

  return (
    <UserModal
      header={"Add User"}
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

          <ButtonBlueSecondary onClick={() => onSubmitUser(createUser)}>
            Create
          </ButtonBlueSecondary>
        </>
      }
    />
  );
}
