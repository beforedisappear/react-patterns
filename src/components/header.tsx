export const Header = ({
  setIsColumnModalOpen,
  setShowUnassigned,
  showUnassigned,
  renderSearch,
}) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <button
          onClick={() => setIsColumnModalOpen(true)}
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
      </div>
      {renderSearch()}
    </div>
  );
};

// export const  = ({}) => {
//     return (

//      );
// }
