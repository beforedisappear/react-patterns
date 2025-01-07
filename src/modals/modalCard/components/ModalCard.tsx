import { Modal } from "../../shared/Modal";
import { useModalCard } from "../hooks/useModalCard";

type Props = {
  modalHeader: React.ReactNode;
  modalForm: React.ReactNode;
};

export const ModalCard = ({ modalHeader, modalForm }: Props) => {
  const { isCardModalOpen } = useModalCard();

  return (
    <Modal isModalOpen={isCardModalOpen}>
      {modalHeader}
      {modalForm}
    </Modal>
  );
};
