import { useState } from 'react';
import { Card } from '../App';

export function useCardsFilters({ cards }: { cards: Card[] }) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCards = cards.filter(
        (card) =>
            card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            card.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return {
        filteredCards,
        searchQuery,
        setSearchQuery,
    };
}
