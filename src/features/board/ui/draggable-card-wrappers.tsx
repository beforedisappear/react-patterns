import { DragEventHandler, FC, PropsWithChildren, ReactNode } from "react";

export type DraggableCardWrapper = {
  onDragStart: DragEventHandler;
  onDragOver: DragEventHandler;
  onDrop: DragEventHandler;
  onDragEnd: DragEventHandler;
  isDragged: boolean;
  isDraggedOver: boolean;
};

export const DraggableCardWrapper: FC<
  PropsWithChildren<DraggableCardWrapper>
> = ({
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

type StartDraggableCardWrapperProps = {
  onDragStart: DragEventHandler;
  children: ReactNode;
};

export const StartDraggableCardWrapper: FC<StartDraggableCardWrapperProps> = ({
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
