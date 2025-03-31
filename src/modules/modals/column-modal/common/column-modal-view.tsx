import { Modal } from "../../components/modal";
import { ModalContent } from "../../components/modal-content";
import { ModalHeader } from "../../components/modal-header";

export function ColumnModalView({
  title,
  closeColumnModal,
  children,
}: {
  title: string;
  closeColumnModal: () => void;
  children: React.ReactNode;
}) {
  return (
    <Modal>
      <ModalContent
        modalHeader={
          <ModalHeader title={title} handleClose={closeColumnModal} />
        }
        modalForm={children}
      />
    </Modal>
  );
}
