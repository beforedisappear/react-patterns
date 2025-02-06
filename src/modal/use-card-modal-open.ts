import { useCardModalContext } from "./components/modal-context";

export function useCardModalOpen() {
  const { addCard, editCard } = useCardModalContext();

  return { addCard, editCard };
}
