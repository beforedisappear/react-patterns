import { useState } from "react";
import type {
  FC,
  ReactNode,
  DragEvent,
  PropsWithChildren,
  ChangeEvent,
} from "react";

import type { Column } from "@/interfaces/column-modal-events";

export const ColumnComponent: FC<PropsWithChildren<ColumnProps>> = ({
  columnDragActions,
  headerClassName,
  header,
  renderSearch,
  bodyClassName,
  cardDragActions,
  renderBody,
  actionButton,
}) => {
  const [columnSearchQueries, setColumnSearchQueries] = useState("");
  const onSearchHandler = (e: ChangeEvent<HTMLInputElement>) =>
    setColumnSearchQueries(e.target.value);

  return (
    <div
      className={
        "bg-white rounded-lg shadow-md p-4 min-w-[300px] " + headerClassName
      }
      {...(columnDragActions && { draggable: true })}
      {...(columnDragActions && columnDragActions)}
    >
      <div className="flex justify-between items-center mb-4">{header}</div>
      {renderSearch && (
        <div className="mb-4">
          {renderSearch({
            value: columnSearchQueries ?? "",
            onChange: onSearchHandler,
          })}
        </div>
      )}

      <div
        className={"space-y-2 " + bodyClassName?.(columnSearchQueries)}
        {...(cardDragActions && cardDragActions)}
      >
        {renderBody(columnSearchQueries)}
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
  renderSearch?: ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  }) => ReactNode;
  bodyClassName?: (searchQuery: string) => string;
  cardDragActions?: {
    onDragOver: (e: DragEvent, cardId?: string) => void;
    onDrop: (
      e: DragEvent,
      targetColumnId: string,
      targetCardId?: string,
    ) => Promise<void>;
  };
  renderBody: (searchQuery: string) => ReactNode;
  actionButton?: ReactNode;
};
