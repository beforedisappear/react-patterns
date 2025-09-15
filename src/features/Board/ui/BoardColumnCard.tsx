import clsx from "clsx";
import type { HTMLAttributes } from "react";

interface Props {
  title: string;
  description: string;
  actionButtons: React.ReactNode;
  dragHandle: React.ReactNode;
  dndProps?: HTMLAttributes<HTMLDivElement>;
  isDragged: boolean;
  isDragOver: boolean;
  assignee?: React.ReactNode;
}

export const BoardColumnCard = (props: Props) => {
  const {
    title,
    description,
    actionButtons,
    dragHandle,
    dndProps,
    isDragged,
    isDragOver,
    assignee,
  } = props;

  return (
    <div
      draggable
      {...dndProps}
      className={clsx(
        "bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px]",
        isDragged && "opacity-50",
        isDragOver && "border-t-4 border-t-blue-500",
      )}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            {dragHandle}
          </div>
          <div>
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
            {assignee}
          </div>
        </div>
        {actionButtons}
      </div>
    </div>
  );
};
