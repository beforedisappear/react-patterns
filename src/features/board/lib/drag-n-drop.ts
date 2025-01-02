import { DragEvent } from "react";

export const handleDragStart =
  (handler: () => unknown) => (event: DragEvent) => {
    event.stopPropagation();
    event.dataTransfer.effectAllowed = "move";
    handler();
  };

export const handleDragOver =
  (handler: () => { dropEffect?: "move" } | undefined | void) =>
  (event: DragEvent) => {
    event.preventDefault();
    event.stopPropagation();

    const { dropEffect } = handler() ?? {};

    if (dropEffect) {
      event.dataTransfer.dropEffect = dropEffect;
    }
  };

export const handleDrop = (handler: () => unknown) => (event: DragEvent) => {
  event.preventDefault();
  event.stopPropagation();
  handler();
};
