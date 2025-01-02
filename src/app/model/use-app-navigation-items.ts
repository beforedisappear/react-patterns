import { useLocation } from "react-router-dom";

import { ROOT_ROUTE, USERS_ROUTE } from "@/kernel/routing";

const getNavigationItemBase = ({
  route,
  pathname,
}: {
  route: string;
  pathname: string;
}) => ({
  route,
  isActive: route === pathname,
});

export const useAppNavigationItems = () => {
  const { pathname } = useLocation();

  return [
    {
      ...getNavigationItemBase({ route: ROOT_ROUTE, pathname }),
      label: "Home",
    },
    {
      ...getNavigationItemBase({ route: USERS_ROUTE, pathname }),
      label: "Users",
    },
  ];
};
