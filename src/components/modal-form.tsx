import { Card, Column } from "../App";


export default function ModalForm({
    title,
    description,
    editing,
    columnId,
    columns,
    setTitle,
    setDescription,
    setColumnId,
    handleSubmitModal,
    actions
}: {
    title: string;
    description?: string;
    editing?: Card | null;
    columnId?: string;
    columns?: Column[];
    setTitle: (value: string) => void;
    setDescription?: (value: string) => void;
    setColumnId?: (id: string) => void;
    handleSubmitModal: (e: React.FormEvent) => void;
    actions: React.ReactNode;
}) {
    return (
        <form
            onSubmit={handleSubmitModal}
            className="space-y-4"
        >
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Title
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    required
                    autoFocus
                />
            </div>
            {setDescription ?
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Description
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => {
                            if (setDescription) setDescription(e.target.value)
                        }}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                        rows={3}
                        required
                    />
                </div> : null
            }

            {editing && (
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Column
                    </label>
                    <select
                        value={columnId}
                        onChange={(e) => {
                            if (setColumnId) setColumnId(e.target.value)
                        }}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="">No Column</option>
                        {columns ? columns.map((column) => (
                            <option key={column.id} value={column.id}>
                                {column.title}
                            </option>
                        )) : null}
                    </select>
                </div>
            )}
            {actions}

        </form>
    )
}
