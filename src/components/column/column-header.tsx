import { Column, DragHandle } from "../../App";

export function ColumnHeader({
  column,
  columnActions,
}: {
  column: Column;
  columnActions: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragHandle />
        </div>
        <h2 className="text-lg font-semibold">{column.title}</h2>
      </div>
      {columnActions}
    </div>
  );
}
