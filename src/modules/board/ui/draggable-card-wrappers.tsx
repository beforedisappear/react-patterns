import { DragEventHandler, FC, ReactNode } from "react";

type DraggableCardWrapper1 = {
  onDragStart: DragEventHandler;
  onDragOver: DragEventHandler;
  onDrop: DragEventHandler;
  onDragEnd: DragEventHandler;
  isDragged: boolean;
  isDraggedOver: boolean;
  children: ReactNode;
};

export const DraggableCardWrapper1: FC<DraggableCardWrapper1> = ({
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

type DraggableCardWrapper2Props = {
  onDragStart: DragEventHandler;
  children: ReactNode;
};

export const DraggableCardWrapper2: FC<DraggableCardWrapper2Props> = ({
  children,
  ...restProps
}) => (
  <div
    draggable
    className="bg-gray-50 p-3 rounded border border-gray-200"
    {...restProps}
  >
    {children}
  </div>
);
