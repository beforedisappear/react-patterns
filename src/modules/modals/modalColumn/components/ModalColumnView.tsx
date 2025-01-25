import { Modal } from "../../shared/Modal";
import { useModalColumn } from "../hooks/useModalColumn";

type Props = {
  modalHeader: React.ReactNode;
  modalForm: React.ReactNode;
};

export const ModalColumnView = ({ modalHeader, modalForm }: Props) => {
  const { isColumnModalOpen } = useModalColumn();

  return (
    <Modal isModalOpen={isColumnModalOpen}>
      {modalHeader}
      {modalForm}
    </Modal>
  );
};
