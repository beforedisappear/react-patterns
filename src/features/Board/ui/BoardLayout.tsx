interface Props {
  children: React.ReactNode;
  header: React.ReactNode;
}

export function BoardLayout({ children, header }: Props) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {header}
        <div className="flex gap-4 overflow-x-auto">{children}</div>
      </div>
    </div>
  );
}
