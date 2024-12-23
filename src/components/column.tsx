import type { FC, ReactNode, DragEvent, PropsWithChildren } from "react";
import { Column } from "../shared/types";

export const ColumnComponent: FC<PropsWithChildren<ColumnProps>> = ({
  columnDragActions,
  headerClassName,
  header,
  search,
  bodyClassName,
  cardDragActions,
  body,
  actionButton,
}) => {
  return (
    <div
      className={
        "bg-white rounded-lg shadow-md p-4 min-w-[300px] " + headerClassName
      }
      {...(columnDragActions && { draggable: true })}
      {...(columnDragActions && columnDragActions)}
    >
      <div className="flex justify-between items-center mb-4">{header}</div>
      {search && <div className="mb-4">{search}</div>}

      <div
        className={"space-y-2 " + bodyClassName}
        {...(cardDragActions && cardDragActions)}
      >
        {body}
        {actionButton}
      </div>
    </div>
  );
};

type ColumnProps = {
  columnDragActions?: {
    onDragStart: (e: DragEvent, column: Column) => void;
    onDragOver: (e: DragEvent, columnId: string) => void;
    onDrop: (e: DragEvent, targetColumnId: string) => Promise<void>;
    onDragEnd: () => void;
  };
  headerClassName?: string;
  header: ReactNode;
  search?: ReactNode;
  bodyClassName?: string;
  cardDragActions?: {
    onDragOver: (e: DragEvent, cardId?: string) => void;
    onDrop: (
      e: DragEvent,
      targetColumnId: string,
      targetCardId?: string,
    ) => Promise<void>;
  };
  body: ReactNode;
  actionButton?: ReactNode;
};
