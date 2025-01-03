import { Column } from "../../../hooks/use-columns";

export function CardFormFields({
  isEditing,
  formData,
  setFormData,
  columns,
}: {
  isEditing: boolean;
  formData: {
    cardTitle: string;
    cardDescription: string;
    cardColumnId: string;
  };
  setFormData: {
    setCardTitle: React.Dispatch<React.SetStateAction<string>>;
    setCardDescription: React.Dispatch<React.SetStateAction<string>>;
    setCardColumnId: React.Dispatch<React.SetStateAction<string>>;
  };
  columns: Column[];
}) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={formData.cardTitle}
          onChange={(e) => setFormData.setCardTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          value={formData.cardDescription}
          onChange={(e) => setFormData.setCardDescription(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>

      {isEditing && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Column
          </label>
          <select
            value={formData.cardColumnId}
            onChange={(e) => setFormData.setCardColumnId(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">No Column</option>
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.title}
              </option>
            ))}
          </select>
        </div>
      )}
    </>
  );
}
