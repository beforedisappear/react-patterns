import { useMemo, useState } from "react";
import { Card } from "../interfaces";
import { sortByOrder } from "../shared/utils";

interface SearchListProps {
  renderCards: (cards: Card[]) => React.ReactNode;
  cards: Card[];
}

export const SearchList = ({ renderCards, cards }: SearchListProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCards = useMemo(() => {
    const columnSearch = searchQuery.toLowerCase();
    return sortByOrder(
      cards.filter(
        (card) =>
          columnSearch === "" ||
          card.title.toLowerCase().includes(columnSearch) ||
          card.description.toLowerCase().includes(columnSearch),
      ),
    );
  }, [cards, searchQuery]);

  return (
    <>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search in column..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
      {renderCards(filteredCards)}
    </>
  );
};
