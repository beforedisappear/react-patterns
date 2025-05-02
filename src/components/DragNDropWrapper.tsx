import * as React from "react";

export default function DragNDropWrapper(
  {
    onDragStart,
    onDragOver,
    onDrop,
    onDragEnd,
    className,
    children,
  }:
  {
    onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
    onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
    onDrop?: (e: React.DragEvent<HTMLDivElement>) => void;
    onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
    className: string;
    children: React.ReactNode;
  }) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={className}
    >
      {children}
    </div>
  )
}