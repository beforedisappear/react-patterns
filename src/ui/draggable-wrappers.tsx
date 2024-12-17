import { DragEventHandler, FC, ReactNode } from "react";

type DraggableWrapper1 = {
  onDragStart: DragEventHandler<HTMLDivElement>;
  onDragOver: DragEventHandler<HTMLDivElement>;
  onDrop: DragEventHandler<HTMLDivElement>;
  onDragEnd: DragEventHandler<HTMLDivElement>;
  isDragged: boolean;
  isDraggedOver: boolean;
  children: ReactNode;
};

export const DraggableWrapper1: FC<DraggableWrapper1> = ({
  onDragStart,
  isDragged,
  isDraggedOver,
  onDragOver,
  onDragEnd,
  children,
  onDrop,
}) => (
  <div
    draggable
    onDragStart={onDragStart}
    onDragOver={onDragOver}
    onDrop={onDrop}
    onDragEnd={onDragEnd}
    className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
      isDragged ? "opacity-50" : ""
    } ${isDraggedOver ? "border-t-4 border-t-blue-500" : ""}`}
  >
    {children}
  </div>
);

type DraggableWrapper2Props = {
  onDragStart: DragEventHandler<HTMLDivElement>;
  children: ReactNode;
};

export const DraggableWrapper2: FC<DraggableWrapper2Props> = ({
  onDragStart,
  children,
}) => (
  <div
    draggable
    onDragStart={onDragStart}
    className="bg-gray-50 p-3 rounded border border-gray-200"
  >
    {children}
  </div>
);
