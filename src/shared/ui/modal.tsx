import { cn } from '../lib';
import { ReactNode } from 'react';

export type ModalProps = {
  className?: string;
  open?: boolean;
  onOpenChange: (open: boolean) => void;
  children?: ReactNode;
  title?: ReactNode;
};

export const Modal = (props: ModalProps) => {
  const { className, onOpenChange, open, children, title } = props;

  if (!open) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50',
        className
      )}
    >
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          {title}
          <button
            onClick={() => {
              onOpenChange(false);
            }}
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
