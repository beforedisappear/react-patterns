import { Column } from "../App";


export default function Modal({
    editing,
    setModalOpen,
    setEditing,
    actions,
    setActiveId
}: {
    editing: Column | null;
    setModalOpen: (value: boolean) => void;
    setEditing: (value: null) => void;
    actions: React.ReactNode;
    setActiveId?: (value: null) => void;
}) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">
                        {editing ? "Edit Column" : "Add Column"}
                    </h2>
                    <button
                        onClick={() => {
                            setModalOpen(false);
                            setEditing(null);
                            if(setActiveId) setActiveId(null)
                        }}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        ✕
                    </button>
                </div>
                {actions}
                {/* <ModalForm
                    handleSubmitModal={handleSubmitColumnModal}
                    title={columnTitle}
                    setTitle={setColumnTitle}
                    actions={
                        <ModalActions
                            editing={editing}
                            setModalOpen={setModalOpen}
                            setEditing={setEditing}
                        />
                    }
                /> */}

            </div>
        </div>
    )
}
