export const TablePageLayout = ({
  header,
  children,
}: React.PropsWithChildren<{ header: React.ReactNode }>) => (
  <div className="min-h-screen bg-gray-100 p-8">
    <div className="mb-8">
      {header}
      <div className="flex gap-4 overflow-x-auto">{children}</div>
    </div>
  </div>
);
