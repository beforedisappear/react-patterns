import { useUsersSearchContext } from "./users-search-context";

export function UsersHeaderSearch() {
  const { usersSearch, setUsersSearch } = useUsersSearchContext();
  return (
    <input
      type="text"
      placeholder="Search users..."
      className="p-2 border rounded"
      value={usersSearch}
      onChange={(e) => setUsersSearch(e.target.value)}
    />
  );
}
