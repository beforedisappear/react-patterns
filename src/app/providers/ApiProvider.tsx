import { ReactNode } from "react";
import { ColumnsApi, ColumnsApiProvider } from "@/entities/Column";
import { CardsApi, CardsApiProvider } from "@/entities/Card";
import { UsersApi, UsersApiProvider } from "@/entities/User";

export const ApiProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ColumnsApiProvider value={ColumnsApi}>
      <CardsApiProvider value={CardsApi}>
        <UsersApiProvider value={UsersApi}>{children}</UsersApiProvider>
      </CardsApiProvider>
    </ColumnsApiProvider>
  );
};
