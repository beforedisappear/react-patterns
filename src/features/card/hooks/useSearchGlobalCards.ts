import { useCards } from '@/services/useCards';
import { useState } from 'react';

export function useSearchGlobalCards() {
  const { cards } = useCards({ shouldFetch: false });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = cards.filter(
    card =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredCards,
  };
}
