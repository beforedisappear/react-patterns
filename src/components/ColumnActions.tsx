import { FC } from "react";

interface BoardActionsProps {
  onAddColumnClick: VoidFunction;
  onShowUnassignedClick: VoidFunction;
  showUnassigned: boolean;
}

export const BoardActions: FC<BoardActionsProps> = ({
  onAddColumnClick,
  onShowUnassignedClick,
  showUnassigned,
}) => {
  return (
    <>
      <button
        onClick={onAddColumnClick}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add Column
      </button>
      <button
        onClick={onShowUnassignedClick}
        className={`px-4 py-2 rounded border ${
          showUnassigned
            ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
      </button>
    </>
  );
};
