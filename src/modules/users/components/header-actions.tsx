export function HeaderActions({
  onCreateUser,
  actionText,
}: {
  onCreateUser: () => void;
  actionText: string;
}) {
  return (
    <button
      className="bg-blue-500 text-white px-4 py-2 rounded"
      onClick={onCreateUser}
    >
      {actionText}
    </button>
  );
}
