export const ColumnHeader = ({
  column,
  setEditingColumn,
  setIsColumnModalOpen,
  deleteColumn,
  columnSearchQueries,
  DragHandleIcon,
  setColumnSearchQueries,
}) => {
  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            {DragHandleIcon}
          </div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setEditingColumn(column);
              setIsColumnModalOpen(true);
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
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search in column..."
          value={columnSearchQueries[column.id] || ""}
          onChange={(e) =>
            setColumnSearchQueries((prev) => ({
              ...prev,
              [column.id]: e.target.value,
            }))
          }
          className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </>
  );
};
