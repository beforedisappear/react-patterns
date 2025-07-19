import Search from "./components/Search.tsx";
import Card from "./components/Card.tsx";
import Header from "./components/Header.tsx";
import ColumnsWrapper from "./components/ColumnsWrapper.tsx";
import DragNDropWrapper from "./components/DragNDropWrapper.tsx";
import UnassignedColumnsList from "./components/UnassignedColumnsList.tsx";
import MainWrapper from "./components/MainWrapper.tsx";
import Column from "./components/Column.tsx";
import {
  getFilteredCards,
  sortByOrder,
} from "./helper.ts";
import { useAppContext } from "./store/AppContext.ts";
import useUnassigned from "./hooks/useUnassigned.ts";
import useModalOpen from "./hooks/useModalOpen.ts";
import ModalAddCard from "./components/modal/modalAddCard/ModalAddCard.tsx";
import ModalUpdateCard from "./components/modal/modalUpdateCard/ModalUpdateCard.tsx";
import ModalAddColumn from "./components/modal/modalAddColumn/ModalAddColumn.tsx";
import ModalUpdateColumn from "./components/modal/modalUpdateColumn/ModalUpdateColumn.tsx";
import { ModalType } from "./components/modal/consts.ts";
import { AppModalProvider, useModalContext } from "./hooks/AppModalContext.tsx";

export interface ICard {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface IColumn {
  id: string;
  title: string;
  order: number;
}

export const API_BASE_URL = "http://localhost:3001";

function AppContent() {

  const { dndStore, columnsCardsStore } = useAppContext()
  const { handleCardDragStart } = dndStore();
  const { createColumn, updateColumn, updateCard, createCard,
    columns, cards, deleteColumn, sortedColumns, deleteCard, searchQuery, setSearchQuery } = columnsCardsStore()

  const {
    isModalOpen, modalType,
    editingCard, cardColumnId, editingColumn,
    activeColumnId, onModalClose, onModalOpen,
  } = useModalContext()

  const {showUnassigned, setShowUnassigned} = useUnassigned()

  return (
    <MainWrapper>
      <Header
        onAddColumn={onModalOpen}
        setShowUnassigned={setShowUnassigned}
        showUnassigned={showUnassigned}
        search={
          <Search
            onSearch={(e) => setSearchQuery(e.target.value)}
            id=""
            placeHolder="Search cards..."
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        }
      />
      <ColumnsWrapper
        columns={sortedColumns.map((column) => {
          return (
            <Column
              key={column.id}
              column={column}
              deleteColumn={deleteColumn}
              cards={cards}
              searchQuery={searchQuery}
              onEditCard={onModalOpen}
              onDeleteCard={deleteCard}
              onEditColumn={onModalOpen}
              onCreatingCardModalOpen={onModalOpen}
            />
          );
        })}
        unassignedColumns={
          showUnassigned && (
            <UnassignedColumnsList
              cards={sortByOrder(
                getFilteredCards(cards, searchQuery).filter(
                  (card) =>
                    card.columnId === null ||
                    columns.every((col) => col.id !== card.columnId),
                ),
              ).map((card) => (
                <DragNDropWrapper
                  key={card.id}
                  className="bg-gray-50 p-3 rounded border border-gray-200"
                  onDragStart={(e) =>
                    handleCardDragStart(e, card)
                  }
                >
                  <Card
                    card={card}
                    onDeleteCard={deleteCard}
                    onEditCard={onModalOpen}
                  />
                </DragNDropWrapper>
              ))}
            />
          )
        }
      />

      {/* Modals */}
      {isModalOpen && modalType === ModalType.MODAL_EDIT_COLUMN && (
        <ModalUpdateColumn
          editingColumn={editingColumn}
          updateColumn={updateColumn}
          onModalClose={onModalClose}
        />
      )}

      {isModalOpen && modalType === ModalType.MODAL_ADD_COLUMN && (
        <ModalAddColumn
          createColumn={createColumn}
          onModalClose={onModalClose}
        />
      )}

      {isModalOpen && modalType === ModalType.MODAL_ADD_CARD && (
        <ModalAddCard
          createCard={createCard}
          activeColumnId={activeColumnId}
          onModalClose={onModalClose}
        />
      )}
      {isModalOpen && modalType === ModalType.MODAL_EDIT_CARD && (
        <ModalUpdateCard
          activeColumnId={activeColumnId}
          onModalClose={onModalClose}
          updateCard={updateCard}
          editingCard={editingCard}
          cardColumnId={cardColumnId}
        />
      )}
    </MainWrapper>
  );
}

const App = () => {
  const modalApi = useModalOpen()

  return (
    <AppModalProvider value={modalApi}>
      <AppContent />
    </AppModalProvider>
  )
}

export default App;
