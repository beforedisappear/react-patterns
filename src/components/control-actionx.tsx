// import { Card, Column } from "../App";

type ControlActionsProps<T> = {
  item: T | null;
  setEditing: (item: T | null) => void;
  setIsModalOpen: (value: boolean) => void;
  deleteItem: (id: string) => void;
};

export default function ControlActions<T extends { id: string }>({
  item,
  setEditing,
  setIsModalOpen,
  deleteItem,
}: ControlActionsProps<T>) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => {
          setEditing(item);
          setIsModalOpen(true);
        }}
        className="text-gray-600 hover:text-gray-800"
      >
        Edit
      </button>
      <button
        onClick={() => {
          if (item) deleteItem(item.id);
        }}
        className="text-red-600 hover:text-red-800"
      >
        Delete
      </button>
    </div>
  );
}
