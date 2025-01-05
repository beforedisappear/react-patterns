import { Column } from "../App";


export default function ModalActions({
    editing,
    setModalOpen,
    setEditing,
    setActiveColumnId,
}: {
    editing: Column | null;
    setModalOpen: (value: boolean) => void;
    setEditing: (value: null) => void;
    setActiveColumnId?: (value: null) => void;
}) {
    return (
        <div className="flex justify-end gap-2">
            <button
                type="button"
                onClick={() => {
                    setModalOpen(false);
                    setEditing(null);
                    if(setActiveColumnId) setActiveColumnId(null)
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
                Cancel
            </button>
            <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
                {editing ? "Update" : "Create"}
            </button>
        </div>
    )
}
