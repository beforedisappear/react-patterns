import { Modal } from "@/shared/ui/Modal";
import { useModalColumn } from "../model/useModalColumn";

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
