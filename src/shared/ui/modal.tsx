import { cn } from "../lib/merge-classes.ts";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  renderTitle: () => React.ReactNode;
  children: React.ReactNode;
};

export const Modal = ({ open, onClose, children, renderTitle }: ModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          {renderTitle()}
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

type ModalTitleProps = {
  text: string;
  className?: string;
};

export const ModalTitle = ({ text, className }: ModalTitleProps) => {
  return <h2 className={cn("text-xl font-semibold", className)}>{text}</h2>;
};
