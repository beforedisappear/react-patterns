import { UserModalContext } from "./UserModalContext";
import { useUserModal } from "../model/useUserModal";

/**
 * @deprecated use globalEventEmmiter instead
 */
export const UserModalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const userModal = useUserModal();

  return (
    <UserModalContext.Provider value={userModal}>
      {children}
    </UserModalContext.Provider>
  );
};
