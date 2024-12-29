import { ReactNode, useState } from "react";
import { cn } from "@/shared/lib/css.ts";

type SearchableSelectProps<
  Id extends string | number,
  Item extends { id: Id },
> = {
  onSelect: (item: Item) => void;
  selectedItemId: string | null;
  items: Item[];
  getItemFilterBySearchQuery: (searchQuery: string) => (item: Item) => boolean;
  placeholder?: string;
  getSelectedItemLabel: (item: Item) => string;
  renderItemOptionContent: (item: Item) => ReactNode;
  className?: string;
};

export const SearchableSelect = <
  Id extends string | number,
  Item extends { id: Id },
>({
  items,
  onSelect,
  selectedItemId,
  getItemFilterBySearchQuery,
  getSelectedItemLabel,
  placeholder = "Select...",
  renderItemOptionContent,
  className,
}: SearchableSelectProps<Id, Item>) => {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredItems = items.filter(getItemFilterBySearchQuery(searchQuery));

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const selectedItem = items.find((item) => item.id === selectedItemId);

  return (
    <div className={cn("relative", className)}>
      <div
        className="border rounded p-2 cursor-pointer flex justify-between items-center"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span>
          {selectedItem ? getSelectedItemLabel(selectedItem) : placeholder}
        </span>
        <svg
          className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {isDropdownOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg">
          <input
            type="text"
            placeholder="Search users..."
            className="w-full p-2 border-b"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="max-h-48 overflow-y-auto">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "p-2 cursor-pointer hover:bg-gray-100",
                  selectedItemId === item.id && "bg-blue-50",
                )}
                onClick={() => {
                  onSelect(item);
                  setIsDropdownOpen(false);
                }}
              >
                {renderItemOptionContent(item)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
