import { Modal } from "../../components/modals/modal";
import { ModalContent } from "../../components/modals/modal-content";
import { ModalHeader } from "../../components/modals/modal-header";

export function ColumnModalView({
  isEdit,
  closeColumnModal,
  children,
}: {
  isEdit: boolean;
  closeColumnModal: () => void;
  children: React.ReactNode;
}) {
  return (
    <Modal>
      <ModalContent
        modalHeader={
          <ModalHeader
            title={isEdit ? "Edit Column" : "Add Column"}
            handleClose={closeColumnModal}
          />
        }
        modalForm={children}
      />
    </Modal>
  );
}
