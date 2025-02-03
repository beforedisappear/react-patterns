export function HeaderLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <div className="flex gap-4 items-center justify-between">{children}</div>
    </div>
  );
}
