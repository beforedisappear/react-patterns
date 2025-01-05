import { Card } from "../../entities/card";
import { useState } from "react";
import { Input } from "../../shared/ui/input.tsx";

export const useSearchColumns = (cards: Card[]) => {
  const [q, setQ] = useState("");

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(q.toLowerCase()) ||
      card.description.toLowerCase().includes(q.toLowerCase()),
  );

  return {
    filteredCards,
    searchField: (
      <div className="w-64">
        <Input
          placeholder="Search cards..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    ),
  };
};
