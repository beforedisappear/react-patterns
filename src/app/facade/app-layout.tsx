import { Outlet, useLocation } from "react-router-dom";

import { useInitBoardStore } from "@/entities/board";
import { useInitUsersStore } from "@/entities/users";

import { Header } from "../ui/header";
import { Layout } from "../ui/layout";

export const AppLayout = () => {
  useInitBoardStore();
  useInitUsersStore();

  const { pathname } = useLocation();

  return (
    <Layout header={<Header pathname={pathname} />} content={<Outlet />} />
  );
};
