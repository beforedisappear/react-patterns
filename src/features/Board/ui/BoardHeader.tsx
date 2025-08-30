import { Button } from "@/shared/ui/Button";
import { Search } from "@/shared/ui/Search";

import { globalEventEmmiter } from "@/kernel/events";

interface Props {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showUnassigned: boolean;
  setShowUnassigned: (show: boolean) => void;
}

export function BoardHeader(props: Props) {
  const { searchQuery, setSearchQuery, showUnassigned, setShowUnassigned } =
    props;

  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <Button onClick={() => globalEventEmmiter.emit("openAddColumnModal")}>
          Add Column
        </Button>

        <Button
          onClick={() => setShowUnassigned(!showUnassigned)}
          variant={showUnassigned ? "tertiary" : "secondary"}
        >
          {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
        </Button>
      </div>

      <div className="w-64">
        <Search
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search cards..."
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
