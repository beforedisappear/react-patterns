import { UserModalContext } from "./UserModalContext";
import { useUserModal } from "../model/useUserModal";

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
