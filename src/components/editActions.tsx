import type { FC } from "react";

export const EditActions: FC<EditActionsProps> = ({
  onEdit,
  onDelete,
  className,
}) => {
  return (
    <>
      <button
        onClick={onEdit}
        className={"text-gray-600 hover:text-gray-800 " + className}
      >
        Edit
      </button>
      <button
        onClick={onDelete}
        className={"text-red-600 hover:text-red-800 " + className}
      >
        Delete
      </button>
    </>
  );
};

type EditActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
  className?: string;
};
