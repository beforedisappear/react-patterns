
import { ModalType } from "@/consts.ts";
import { ICard, IColumn, ModalTypes } from "@/shared/types.ts";
import IconDnd from "@/shared/components/IconDnd.tsx";

export default function ColumnHeader(
  {
    column,
    onEditColumn,
    onDeleteColumn
  }:
  {
    column: IColumn,
    onEditColumn: ({ card, column, columnId, modalType }: {
      card?: ICard
      column?: IColumn
      columnId?: string
      modalType: ModalTypes
    }) => void,
    onDeleteColumn: (columnId: string) => void
  }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <IconDnd />
        </div>
        <h2 className="text-lg font-semibold">{column.title}</h2>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEditColumn({ column, modalType: ModalType.MODAL_EDIT_COLUMN })}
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
  );
}
