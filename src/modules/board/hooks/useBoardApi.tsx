import { useContext } from "react";
import { BoardApiContext } from "../model/BoardApiContext";

export const useBoardApi = () => {
  const context = useContext(BoardApiContext);

  if (!context) {
    throw new Error("useBoardApi must be used within a BoardApiProvider");
  }

  return context;
};
