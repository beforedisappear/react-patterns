import { TCard } from '@/services/board';

import { useState } from 'react';

export const useFilteredCards = ({ cards }: { cards: TCard[] }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredCards,
  };
};
