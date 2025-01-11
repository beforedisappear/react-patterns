import BoardView from "./BoardView.tsx";
import { ColumnApiProvider } from "./column/hooks/columnActionContext.tsx";
import { columnsApi } from "./column/services/columnsApi.ts";
import { CardApiProvider } from "./card/hooks/cardActionContext.tsx";
import { cardsApi } from "./card/services/cardsApi.ts";

export const Board = () => (
  <ColumnApiProvider value={columnsApi}>
    <CardApiProvider value={cardsApi}>
      <BoardView />
    </CardApiProvider>
  </ColumnApiProvider>
);
