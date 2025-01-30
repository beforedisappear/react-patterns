import { Modal } from "@/shared/ui/Modal";
import { useModalCard } from "../model/useModalCard";

type Props = {
  modalHeader: React.ReactNode;
  modalForm: React.ReactNode;
};

export const ModalCardView = ({ modalHeader, modalForm }: Props) => {
  const { isCardModalOpen } = useModalCard();

  return (
    <Modal isModalOpen={isCardModalOpen}>
      {modalHeader}
      {modalForm}
    </Modal>
  );
};
