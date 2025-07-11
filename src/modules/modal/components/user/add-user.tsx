import { useUserModalContext } from "../modal-context";
import { UserModal } from "../modal";
import { ButtonBlueSecondary, ButtonGraySecondary } from "../button";
import { useAddUserForm } from "./use-add-user-form";

import type { UserModalProps } from "@/modules/modal";
import { userEventEmitter } from "@/interfaces/user-modal-events";

export function AddUserModal({
  createUser,
}: Omit<UserModalProps, "updateUser">) {
  const { isCreateUserModalOpen, setIsCreateUserModalOpen, userEdit } =
    useUserModalContext();

  const { email, name, role } = userEdit;

  const { onSubmitUser, changeUserEmail, changeUserName, changeUserRole } =
    useAddUserForm({
      setIsCreateUserModalOpen,
      userEdit,
    });

  const closeUserModal = userEventEmitter.emit.bind(
    userEventEmitter,
    "closeUserModal",
    undefined,
  );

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
