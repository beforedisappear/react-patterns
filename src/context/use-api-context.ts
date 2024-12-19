import { useContext } from "react";
import { APIContext } from "./api-context";

export function useAPIContext() {
  const context = useContext(APIContext);

  if (!context) {
    throw new Error("useAPIContext must be used within a APIProvider");
  }

  return context;
}
