import { ReactNode } from "react";
import { ColumnsApi } from "../api/ColumnsApi";
import { ColumnsApiProvider } from "./ColumnsApiContext";
import { CardsApi } from "../api/CardApi";
import { CardsApiProvider } from "./CardsApiContext";

export const ApiProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ColumnsApiProvider value={ColumnsApi}>
      <CardsApiProvider value={CardsApi}>{children}</CardsApiProvider>
    </ColumnsApiProvider>
  );
};
