import { DragEventHandler, FC, PropsWithChildren, ReactNode } from "react";
import { DragHandle } from "../../../shared/ui/drag-handle.tsx";

type DraggableColumnProps = {
  title: string;
  actions: ReactNode;
  search: ReactNode;
  children: ReactNode;
  isDraggedOver: boolean;
  onDragStart: DragEventHandler;
  onDragOver: DragEventHandler;
  onDrop: DragEventHandler;
  onDragEnd: DragEventHandler;
};

// const isDraggedOver = dragOverColumnId === column.id
// onDragStart={(e) => handleColumnDragStart(e, column)}
// onDragOver={(e) => handleColumnDragOver(e, column.id)}
// onDrop={(e) => handleColumnDrop(e, column.id)}
// onDragEnd={handleDragEnd}

export const DraggableColumn: FC<DraggableColumnProps> = ({
  title,
  actions,
  search,
  isDraggedOver,
  children,
  ...restProps
}) => (
  <div
    draggable
    className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
      isDraggedOver ? "border-2 border-blue-500" : ""
    }`}
    {...restProps}
  >
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragHandle />
        </div>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      <div className="flex gap-2">{actions}</div>
    </div>
    <div className="mb-4">{search}</div>

    {children}
  </div>
);

// const isDraggedOverEmpty =  draggedCard && getColumnCards(column.id).length === 0;
// onDragOver={(e) => handleCardDragOver(e, column.id)}
// onDrop={(e) => handleCardDrop(e, column.id)}

type DraggableColumnInnerProps = PropsWithChildren<{
  isDraggedOverEmpty: boolean;
  onDragOver: DragEventHandler;
  onDrop: DragEventHandler;
}>;

export const DraggableColumnInner: FC<DraggableColumnInnerProps> = ({
  children,
  isDraggedOverEmpty,
  ...restProps
}) => (
  <div
    className={`space-y-2 min-h-[50px] ${
      isDraggedOverEmpty
        ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
        : ""
    }`}
    {...restProps}
  >
    {children}
  </div>
);
