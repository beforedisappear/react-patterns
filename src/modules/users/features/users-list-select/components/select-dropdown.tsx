export function SelectDropdown({
  dropdownSearch,
  dropdownList,
}: {
  dropdownSearch: React.ReactNode;
  dropdownList: React.ReactNode;
}) {
  return (
    <div className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg">
      {dropdownSearch}
      {dropdownList}
    </div>
  );
}
