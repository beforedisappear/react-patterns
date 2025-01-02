import { DragEvent } from "react";

export const handleDragStart =
  (handler: () => unknown) => (event: DragEvent) => {
    event.stopPropagation();
    event.dataTransfer.effectAllowed = "move";
    handler();
  };

export const handleDrop = (handler: () => unknown) => (event: DragEvent) => {
  event.preventDefault();
  event.stopPropagation();
  handler();
};
