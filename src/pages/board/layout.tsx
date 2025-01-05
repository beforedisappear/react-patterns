export const Layout = ({
  createColumn,
  searchField,
  toggleAssigned,
  children,
}: {
  createColumn: React.ReactNode;
  searchField: React.ReactNode;
  toggleAssigned: React.ReactNode;
  children: React.ReactNode;
}) => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-4 items-center">
            {createColumn}
            {toggleAssigned}
          </div>
          {searchField}
        </div>
      </div>
      <div className="flex gap-4 overflow-x-auto">{children}</div>
    </div>
  );
};
