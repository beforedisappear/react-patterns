export function Root({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto p-4">{children}</div>
    </div>
  );
}
