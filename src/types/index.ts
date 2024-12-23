
export type Card = {
    id: string;
    columnId: string | null;
    title: string;
    description: string;
    order: number;
}

export type Column = {
    id: string;
    title: string;
    order: number;
}

