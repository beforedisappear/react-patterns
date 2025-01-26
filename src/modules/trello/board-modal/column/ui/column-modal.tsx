import { Column } from "../../../../../services/board/domain";
import { Modal } from "../../../../../shared/ui/modal.tsx";

export const ColumnModal = ({
  setIsColumnModalOpen,
  setEditingColumn,
  createColumn,
  columnTitle,
  setColumnTitle,
  updateColumn,
  editingColumn,
}: {
  editingColumn: Column | null;
  setEditingColumn: (column: Column | null) => void;
  setIsColumnModalOpen: (isOpen: boolean) => void;
  columnTitle: string;
  setColumnTitle: (title: string) => void;
  createColumn: (title: string) => void;
  updateColumn: () => void;
  deleteColumn: (id: string) => void;
}) => {
  return (
    // <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    //   <div className="bg-white rounded-lg p-6 w-full max-w-md">
    //     <div className="flex justify-between items-center mb-4">
    //       <h2 className="text-xl font-semibold">
    //         {editingColumn ? "Edit Column" : "Add Column"}
    //       </h2>
    //       <button
    //         onClick={() => {
    //           setIsColumnModalOpen(false);
    //           setEditingColumn(null);
    //         }}
    //         className="text-gray-500 hover:text-gray-700"
    //       >
    //         ✕
    //       </button>
    //     </div>
    //     <form
    //       onSubmit={(e) => {
    //         e.preventDefault();
    //         if (editingColumn) {
    //           updateColumn();
    //         } else {
    //           createColumn(columnTitle);
    //         }
    //
    //         setIsColumnModalOpen(false);
    //         setEditingColumn(null);
    //         setColumnTitle("");
    //       }}
    //       className="space-y-4"
    //     >
    //       <div>
    //         <label className="block text-sm font-medium text-gray-700">
    //           Title
    //         </label>
    //         <input
    //           type="text"
    //           value={columnTitle}
    //           onChange={(e) => setColumnTitle(e.target.value)}
    //           className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
    //           required
    //           autoFocus
    //         />
    //       </div>
    //       <div className="flex justify-end gap-2">
    //         <button
    //           type="button"
    //           onClick={() => {
    //             setIsColumnModalOpen(false);
    //             setEditingColumn(null);
    //           }}
    //           className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
    //         >
    //           Cancel
    //         </button>
    //         <button
    //           type="submit"
    //           className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
    //         >
    //           {editingColumn ? "Update" : "Create"}
    //         </button>
    //       </div>
    //     </form>
    //   </div>
    // </div>
    <Modal
      title={<h2>{editingColumn ? "Edit Column" : "Add Column"}</h2>}
      onClose={() => {
        setIsColumnModalOpen(false);
        setEditingColumn(null);
      }}
      footer={
        <>
          <button
            type="button"
            onClick={() => {
              setIsColumnModalOpen(false);
              setEditingColumn(null);
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
          >
            {editingColumn ? "Update" : "Create"}
          </button>
        </>
      }
    >
      form
    </Modal>
  );
};
