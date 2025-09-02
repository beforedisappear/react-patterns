import { ICard, IColumn } from "@/shared/types.ts";
import { ModalType } from "@/consts.ts";
import { useNavigate } from "react-router-dom";

export default function Header(
  {
    onAddColumn,
    setShowUnassigned,
    showUnassigned,
    search,
  }:
  {
    onAddColumn:  ({ card, column, columnId }: {
      card?: ICard
      column?: IColumn
      columnId?: string
      modalType: string
    }) => void
    setShowUnassigned:  (value: React.SetStateAction<boolean>) => void;
    showUnassigned: boolean;
    search: React.ReactNode;
  }) {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <button
          onClick={() => onAddColumn({modalType: ModalType.MODAL_ADD_COLUMN})}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Column
        </button>
        <button
          onClick={() => setShowUnassigned(!showUnassigned)}
          className={`px-4 py-2 rounded border ${
            showUnassigned
              ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
        </button>
        <button
          onClick={() => navigate('/users')}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Go to users list
        </button>
      </div>
      <div className="w-64">
        {search}
      </div>
    </div>
  )
}
