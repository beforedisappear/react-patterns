import { modalContext } from "./components/modal-contex";
import { useModal } from "./hooks/use-modal";

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const modal = useModal();
  return (
    <modalContext.Provider value={modal}>{children}</modalContext.Provider>
  );
}
