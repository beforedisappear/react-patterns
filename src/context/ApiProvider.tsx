import { ReactNode } from "react";
import { ColumnsApi, ColumnsApiProvider } from "@/modules/column";
import { CardsApi, CardsApiProvider } from "@/modules/card";

export const ApiProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ColumnsApiProvider value={ColumnsApi}>
      <CardsApiProvider value={CardsApi}>{children}</CardsApiProvider>
    </ColumnsApiProvider>
  );
};
