import type { FC, ReactNode, FormEvent } from "react";
import { ButtonX } from "../../components/button";

export const Modal: FC<ModalProps> = ({
  header,
  onClose,
  onSubmit,
  body,
  actionButtons,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{header}</h2>
          <ButtonX onClick={onClose} />
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          {body}
          <div className="flex justify-end gap-2">{actionButtons}</div>
        </form>
      </div>
    </div>
  );
};

export const UserModal: FC<
  Pick<ModalProps, "header" | "body" | "actionButtons">
> = ({ header, body, actionButtons }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl mb-4">{header}</h2>
        {body}
        <div className="flex justify-end gap-2">{actionButtons}</div>
      </div>
    </div>
  );
};

type ModalProps = {
  header: ReactNode;
  onClose: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  body: ReactNode;
  actionButtons: ReactNode;
};
