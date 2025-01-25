import { ActionButton } from "../../../shared/ui/action-button.tsx";
import { TextField } from "../../../shared/ui/text-field.tsx";

type Props = {
  searchQuery: string;
  showUnassigned: boolean;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  setShowUnassigned: React.Dispatch<React.SetStateAction<boolean>>;
  onAddColumn: () => void;
};

export const Toolbar = ({
  searchQuery,
  showUnassigned,
  setSearchQuery,
  setShowUnassigned,
  onAddColumn,
}: Props) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <ActionButton
          onClick={onAddColumn}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          title={"Add Column"}
        />

        <ActionButton
          onClick={() => setShowUnassigned(!showUnassigned)}
          className={`px-4 py-2 rounded border ${
            showUnassigned
              ? "bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
          title={showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
        />
      </div>
      <div className="w-64">
        <TextField
          placeholder="Search cards..."
          value={searchQuery}
          onChange={(v) => setSearchQuery(v)}
        />
      </div>
    </div>
  );
};
