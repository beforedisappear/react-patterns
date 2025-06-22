import { Modal } from "../../components/modal";
import { ModalContent } from "../../components/modal-content";
import { ModalHeader } from "../../components/modal-header";

export function UserModalView({
  title,
  closeUserModal,
  children,
}: {
  title: string;
  closeUserModal: () => void;
  children: React.ReactNode;
}) {
  return (
    <Modal>
      <ModalContent
        modalHeader={<ModalHeader title={title} handleClose={closeUserModal} />}
        modalForm={children}
      />
    </Modal>
  );
}
