import { useModalService } from "../shared/hooks/use-modal-service.ts";
import { ModalProvider as ModalDI } from "../shared/hooks/use-modal.tsx";

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const modalService = useModalService();
  return <ModalDI value={modalService}>{children}</ModalDI>;
};
