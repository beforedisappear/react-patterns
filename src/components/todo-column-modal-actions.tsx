export function TodoColumnModalActions({
    onCloseModal,
    isEditing,
}: {
    onCloseModal: () => void;
    isEditing: boolean;
}) {
    return (
        <>
            <button
                type="button"
                onClick={onCloseModal}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
                Cancel
            </button>
            <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
                {isEditing ? 'Update' : 'Create'}
            </button>
        </>
    );
}
