import { BoardApiProvider, boardApi } from "@/features/Board";

export function BoardPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <BoardApiProvider value={boardApi}>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="mb-8">{children}</div>
      </div>
    </BoardApiProvider>
  );
}
