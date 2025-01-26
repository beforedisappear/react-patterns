import { Board } from "../../../../services/board/domain";

type BoardProcessor = (board: Board[]) => Board[];

export const useProcessedBoard = (
  board: Board[],
  process: BoardProcessor[],
) => {
  const processedBoard = process.reduce((acc, proc) => proc(acc), board);
  return { processedBoard };
};
