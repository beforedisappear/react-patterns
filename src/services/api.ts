import { cardAPI, ICardAPI } from "./card-api";
import { columnAPI, IColumnAPI } from "./column-api";

export interface IAPIService {
  column: IColumnAPI;
  card: ICardAPI;
}

export const APIService = {
  column: {
    ...columnAPI,
  },
  card: {
    ...cardAPI
  }
};
