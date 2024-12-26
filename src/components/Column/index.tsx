import { Card, Column } from "../../types";
import { DragHandle } from "../DragHandle";

type Props = {
    dragHandle: React.ReactNode
    column: Column
    deleteColumnButton: React.ReactNode
    editColumnButton: React.ReactNode
    cards: React.ReactNode
    renderInput: (columnId: string) => React.ReactNode
    handleColumnDragOver: (e: React.DragEvent, columnId: string) => void
    handleColumnDragStart: (e: React.DragEvent, column: Column) => void
    handleColumnDrop: (e: React.DragEvent, targetColumnId: string) => Promise<void>
    handleDragEnd: () => void
    dragOverColumnId: string | null
}
export const ColumnComponent = ({
    column,
    cards,
    dragHandle,
    deleteColumnButton,
    editColumnButton,
    dragOverColumnId,
    handleColumnDragOver,
    handleColumnDragStart,
    handleColumnDrop,
    handleDragEnd,
    renderInput

}: Props) => {
    return (<div
        key={column.id}
        draggable
        onDragStart={(e) => handleColumnDragStart(e, column)}
        onDragOver={(e) => handleColumnDragOver(e, column.id)}
        onDrop={(e) => handleColumnDrop(e, column.id)}
        onDragEnd={handleDragEnd}
        className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
            }`}
    >
        <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
                <div className="cursor-grab active:cursor-grabbing">
                    {dragHandle}
                </div>
                <h2 className="text-lg font-semibold">{column.title}</h2>
            </div>
            <div className="flex gap-2">
                {editColumnButton}
                {deleteColumnButton}
            </div>
        </div>
        <div className="mb-4">
            {renderInput(column.id)}
        </div>

        {cards}

    </div>)
}