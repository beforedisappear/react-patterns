import { TCard } from '@/services/board';

import { filterCards } from '../domain/board';
import { useMemo, useState } from 'react';

export const useFilteredCards = ({ cards }: { cards: TCard[] }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = useMemo(() => {
    return filterCards({ cards, searchQuery });
  }, [searchQuery, cards]);

  return {
    searchQuery,
    setSearchQuery,
    filteredCards,
  };
};
