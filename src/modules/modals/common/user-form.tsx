import { DefaultUser, User } from "./types";

export function UserForm({
  user,
  submitText,
  onSubmit,
  onChange,
  onCancel,
}: {
  user: User | DefaultUser;
  submitText: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCancel: () => void;
}) {
  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        className="w-full p-2 mb-2 border rounded"
        value={user.name}
        onChange={onChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="w-full p-2 mb-2 border rounded"
        value={user.email}
        onChange={onChange}
      />
      <input
        type="text"
        name="role"
        placeholder="Role"
        className="w-full p-2 mb-4 border rounded"
        value={user.role}
        onChange={onChange}
      />
      <div className="flex justify-end gap-2">
        <button
          className="bg-gray-500 text-white px-4 py-2 rounded"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
}
