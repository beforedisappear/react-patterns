import { Outlet } from "react-router-dom";

import { useInitBoardStore } from "@/entities/board";
import { useInitUsersStore } from "@/entities/users";

import { useAppNavigationItems } from "../model/use-app-navigation-items";

import { Header } from "../ui/header";
import { Layout } from "../ui/layout";

export const AppLayout = () => {
  useInitBoardStore();
  useInitUsersStore();

  const navigationItems = useAppNavigationItems();

  return (
    <Layout
      header={<Header navigationItems={navigationItems} />}
      content={<Outlet />}
    />
  );
};
