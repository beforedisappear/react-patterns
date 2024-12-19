import { IAPIService } from "../services/api";
import { APIContext } from "./api-context";

export function APIContextProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: IAPIService;
}) {
  return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
}
