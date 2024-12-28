import { useInitBoardStore } from "@/entities/board";
import { useInitUsersStore } from "@/entities/users";

export const InitStores = () => {
  useInitBoardStore();
  useInitUsersStore();

  return null;
};
