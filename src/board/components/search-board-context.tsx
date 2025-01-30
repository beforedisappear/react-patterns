import { createContext, useContext } from "react";
import { useSearchBoard } from "../hooks/use-search-board";

type Search = ReturnType<typeof useSearchBoard>;

const searchBoardContext = createContext<Search | null>(null);

export const useSearchBoardContext = () => {
  const context = useContext(searchBoardContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchHeaderProvider");
  }
  return context;
};

export const SearchBoardProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const value = useSearchBoard();
  return (
    <searchBoardContext.Provider value={value}>
      {children}
    </searchBoardContext.Provider>
  );
};
