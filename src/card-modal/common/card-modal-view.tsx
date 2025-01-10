import { Modal } from "../../components/modals/modal";
import { ModalContent } from "../../components/modals/modal-content";
import { ModalHeader } from "../../components/modals/modal-header";

export function CardModalView({
  title,
  closeCardModal,
  children,
}: {
  title: string;
  closeCardModal: () => void;
  children: React.ReactNode;
}) {
  return (
    <Modal>
      <ModalContent
        modalHeader={<ModalHeader title={title} handleClose={closeCardModal} />}
        modalForm={children}
      />
    </Modal>
  );
}
