export function ModalContent({
  modalHeader,
  modalForm,
}: {
  modalHeader: React.ReactNode;
  modalForm: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg p-6 w-full max-w-md">
      {modalHeader}
      {modalForm}
    </div>
  );
}
