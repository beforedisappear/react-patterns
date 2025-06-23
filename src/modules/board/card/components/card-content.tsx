import { DragHandle } from "@/shared/ui-kit/icons/drag-handle";

export function CardContent({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-2">
      <div className="cursor-grab active:cursor-grabbing mt-1">
        <DragHandle />
      </div>
      <div>
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}
