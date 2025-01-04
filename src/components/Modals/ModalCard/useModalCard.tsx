import { create } from 'zustand'

interface Column {
  id: string;
  title: string;
  order: number;
}

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

// editingCard: Card | null;
// setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
// setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
// setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;

// const [editingCard, setEditingCard] = useState<Card | null>(null);
  // const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  // const [cardTitle, setCardTitle] = useState("");
  // const [cardDescription, setCardDescription] = useState("");
  // const [cardColumnId, setCardColumnId] = useState<string>("");

interface ModalCardState {
  isCardModalOpen: boolean;
  editingCard: Card | null;
  columnTitle: string;
  setIsCardModalOpen: (value: boolean) => void
  setEditingCard: (value: Card | null) => void;
  setColumnTitle: (value: string) => void;
  activeColumnId: string | null;
  setActiveColumnId: (value: string | null) => void;
  cardTitle: string;
  setCardTitle:  (value: string) => void;
  cardDescription: string;
  setCardDescription: (value: string) => void;
  cardColumnId: string;
  setCardColumnId: (value: string) => void;
}

export const useModalCard = create<ModalCardState>()((set) => ({
  isCardModalOpen: false,
  editingCard: null,
  columnTitle: "",
  activeColumnId: null,
  cardTitle: "",
  cardDescription: "",
  cardColumnId: "",
  setIsCardModalOpen: (value) =>
   set({ isCardModalOpen: value }),
  setEditingCard: (value) => set({ editingCard: value }),
  setColumnTitle: (value) => set({ columnTitle: value }),
  setActiveColumnId: (value) => set({ activeColumnId: value }),
  setCardTitle: (value) => set({ cardTitle: value }),
  setCardDescription: (value) => set({ cardDescription: value }),
  setCardColumnId: (value) => set({ cardColumnId: value }),
}))