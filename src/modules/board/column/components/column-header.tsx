import { DragHandle } from "@/shared/ui-kit/icons/drag-handle";

export function ColumnHeader({
  columnTitle,
  columnActions,
}: {
  columnTitle: string;
  columnActions: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragHandle />
        </div>
        <h2 className="text-lg font-semibold">{columnTitle}</h2>
      </div>
      {columnActions}
    </div>
  );
}
