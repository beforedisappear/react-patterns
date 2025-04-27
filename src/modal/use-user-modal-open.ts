import { useUserModalContext } from "./components/modal-context";

export function useUserModalOpen() {
  const { addUser, editUser } = useUserModalContext();

  return { addUser, editUser };
}
