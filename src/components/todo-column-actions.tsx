export function TodoColumnActions({
    deleteColumn,
    editModalClick,
}: {
    deleteColumn: () => void;
    editModalClick: () => void;
}) {
    return (
        <>
            <button
                onClick={editModalClick}
                className="text-gray-600 hover:text-gray-800"
            >
                Edit
            </button>
            <button
                onClick={deleteColumn}
                className="text-red-600 hover:text-red-800"
            >
                Delete
            </button>
        </>
    );
}
