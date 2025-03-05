export const ShowUnassigned = ({
  setShowUnassigned,
  showUnassigned,
}: {
  setShowUnassigned: (show: boolean) => void;
  showUnassigned: boolean;
}) => {
  return (
    <button
      onClick={() => {
        setShowUnassigned(!showUnassigned);
        localStorage.setItem("showUnassigned", JSON.stringify(!showUnassigned));
      }}
      className={`px-4 py-2 rounded border ${
        showUnassigned
          ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
      }`}
    >
      {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
    </button>
  );
};
