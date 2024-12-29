import { FC } from "react";

import { Button } from "@/shared/ui/button.tsx";
import { DragHandle } from "@/shared/ui/drag-handle.tsx";
import { cn } from "@/shared/lib/css.ts";

type DraggableCardInnerProps = {
  onEdit: () => void;
  onDelete: () => void;
  user: { name: string } | null;
  card: {
    title: string;
    description: string;
  };
  className?: string;
};

export const DraggableCardInner: FC<DraggableCardInnerProps> = ({
  card,
  user,
  onEdit,
  onDelete,
  className,
}) => (
  <div className={cn("flex flex-col gap-2", className)}>
    <div className="flex justify-between items-start">
      <div className="flex gap-2">
        <div className="cursor-grab active:cursor-grabbing mt-1">
          <DragHandle />
        </div>
        <div>
          <h3 className="font-medium">{card.title}</h3>
          <p className="text-sm text-gray-600">{card.description}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={onEdit} variant={"flat-neutral"} size={"sm"}>
          Edit
        </Button>
        <Button onClick={onDelete} variant={"flat-destructive"} size={"sm"}>
          Delete
        </Button>
      </div>
    </div>
    <div className="pl-6 text-sm text-gray-600">
      {user ? (
        <span>
          Assigned to <b>{user.name}</b>
        </span>
      ) : (
        <span>No user assigned</span>
      )}
    </div>
  </div>
);
