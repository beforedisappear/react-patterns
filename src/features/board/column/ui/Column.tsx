import { ColumnType } from "@/kernel/types";

export type DragState = "dragging" | "dragover" | undefined;

export type DragAndDropProps = {
  columnState: DragState;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
};

type Props = {
  column: ColumnType;
  dnd: DragAndDropProps;
  toggleColumnModal: (value: boolean) => void;
  deleteColumn: (id: string) => Promise<void>;
  updateEditingColumn: (value: ColumnType | null) => void;
  cursor: React.ReactNode;
  renderSearch: (id: string) => React.ReactNode;
  children: React.ReactNode;
};

export const Column = ({
  column,
  dnd,
  toggleColumnModal,
  deleteColumn,
  updateEditingColumn,
  cursor,
  renderSearch,
  children,
}: Props) => {
  return (
    <div
      key={column.id}
      draggable
      onDragStart={dnd.onDragStart}
      onDragOver={dnd.onDragOver}
      onDrop={dnd.onDrop}
      onDragEnd={dnd.onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dnd.columnState === "dragging" ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">{cursor}</div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              updateEditingColumn(column);
              toggleColumnModal(true);
            }}
            className="text-gray-600 hover:text-gray-800"
          >
            Edit
          </button>
          <button
            onClick={() => deleteColumn(column.id)}
            className="text-red-600 hover:text-red-800"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="mb-4">{renderSearch(column.id)}</div>
      {children}
    </div>
  );
};
