import { Modal } from "../../components/modals/modal";
import { ModalContent } from "../../components/modals/modal-content";
import { ModalHeader } from "../../components/modals/modal-header";

export function CardModalView({
  isEdit,
  closeCardModal,
  children,
}: {
  isEdit: boolean;
  closeCardModal: () => void;
  children: React.ReactNode;
}) {
  return (
    <Modal>
      <ModalContent
        modalHeader={
          <ModalHeader
            title={isEdit ? "Edit Card" : "Add Card"}
            handleClose={closeCardModal}
          />
        }
        modalForm={children}
      />
    </Modal>
  );
}
