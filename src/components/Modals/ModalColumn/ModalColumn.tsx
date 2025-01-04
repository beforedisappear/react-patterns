import { useModalColumn } from "./useModalColumn";

type Props = {
  modalHeader: React.ReactNode;
  modalForm: React.ReactNode;
}

export const ModalColumn = ({ modalHeader, modalForm }: Props) => {
  const {isColumnModalOpen} = useModalColumn()
  console.log("isColumnModalOpen", isColumnModalOpen);
  
  if (!isColumnModalOpen) {return null}
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        {modalHeader}
        {modalForm}
      </div>
    </div>
  );
};
