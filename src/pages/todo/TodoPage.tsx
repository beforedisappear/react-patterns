import { TodoList } from "@/features/todo";

export default function TodoPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <TodoList />
      </div>
    </div>
  )
}