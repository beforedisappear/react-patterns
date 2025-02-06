import { useState } from "react";

export const useSearch = () => {
  const [usersSearch, setUsersSearch] = useState("");

  return { usersSearch, setUsersSearch };
};
