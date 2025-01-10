import { Modal } from "../../components/modals/modal";
import { ModalContent } from "../../components/modals/modal-content";
import { ModalHeader } from "../../components/modals/modal-header";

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
