import { Modal } from "../../components/modal";
import { ModalContent } from "../../components/modal-content";
import { ModalHeader } from "../../components/modal-header";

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
