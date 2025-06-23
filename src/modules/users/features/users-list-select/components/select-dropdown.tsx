export function SelectDropdown({
  isOpen,
  dropdownSearch,
  dropdownList,
}: {
  isOpen: boolean;
  dropdownSearch: React.ReactNode;
  dropdownList: React.ReactNode;
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg">
      {dropdownSearch}
      {dropdownList}
    </div>
  );
}
