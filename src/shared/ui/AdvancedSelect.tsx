import { useState } from "react";

interface Option {
  name: string;
  value: string;
}

interface Props<T extends Option> {
  options: Option[];
  onFieldSelect?: (option: T["value"]) => void;
  selectedOptionValue?: T["value"];
  filtredProps?: (keyof T)[];
}

export function AdvancedSelect<T extends Option>(props: Props<T>) {
  const { options, onFieldSelect, selectedOptionValue, filtredProps } = props;

  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === selectedOptionValue,
  );

  const filtredOptions = options.filter((option) =>
    filtredProps?.some((prop) => {
      const propValue = option[prop as keyof typeof option];

      if (!propValue && typeof propValue !== "string") {
        return false;
      }

      return propValue.toLowerCase().includes(searchQuery.toLowerCase());
    }),
  );

  return (
    <div className="relative">
      <div
        className="border rounded p-2 cursor-pointer flex justify-between items-center"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span>{selectedOption ? selectedOption.name : "Select option"}</span>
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
            placeholder="Search options..."
            className="w-full p-2 border-b"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="max-h-48 overflow-y-auto">
            {filtredOptions.map((option) => (
              <div
                key={option.value}
                className={`p-2 cursor-pointer hover:bg-gray-100 ${
                  selectedOptionValue === option.value ? "bg-blue-50" : ""
                }`}
                onClick={() => {
                  onFieldSelect?.(option.value);
                  setIsDropdownOpen(false);
                }}
              >
                <div className="font-medium">{option.name}</div>
                <div className="text-sm text-gray-600">{option.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
