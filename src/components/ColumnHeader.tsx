import { IColumn } from "../App.tsx";
import DragHandle from "./DragHandle.tsx";

export default function ColumnHeader(
  {
    column,
    onEditColumn,
    onDeleteColumn
  }:
  {
    column: IColumn,
    onEditColumn: (column: IColumn) => void,
    onDeleteColumn: (columnId: string) => void
  }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragHandle />
        </div>
        <h2 className="text-lg font-semibold">{column.title}</h2>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEditColumn(column)}
          className="text-gray-600 hover:text-gray-800"
        >
          Edit
        </button>
        <button
          onClick={() => onDeleteColumn(column.id)}
          className="text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
