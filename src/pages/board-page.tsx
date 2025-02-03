import { Board } from "@/features/board-group";

export function BoardPage() {
  return (
    <div className="flex gap-4 overflow-x-auto">
      <Board />
    </div>
  );
}
