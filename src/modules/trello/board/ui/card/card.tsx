import { DragHandle } from "../shared/drag-handle.tsx";
import { HTMLAttributes, ReactNode } from "react";

export const CardView = ({
  card,
  isDraggedCard,
  isDragOverCard,
  actions,
  ...rest
}: {
  card: { title: string; description?: string };
  actions?: ReactNode;
  isDraggedCard: boolean;
  isDragOverCard: boolean;
} & HTMLAttributes<HTMLElement>) => {
  return (
    <div
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        isDraggedCard ? "opacity-50" : ""
      } ${isDragOverCard ? "border-t-4 border-t-blue-500" : ""}`}
      {...rest}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            {card.description && (
              <p className="text-sm text-gray-600">{card.description}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">{actions}</div>
      </div>
    </div>
  );
};
