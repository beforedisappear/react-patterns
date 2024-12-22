export function Modal({
  submitHandler,
  modalClose,
  actions,
  children,
}: {
  submitHandler: () => void;
  modalClose: React.ReactNode;
  actions: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        {modalClose}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitHandler();
          }}
          className="space-y-4"
        >
          {children}
          <div className="flex justify-end gap-2">
            {actions}
          </div>
        </form>
      </div>
    </div>
  );
}