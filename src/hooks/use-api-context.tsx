import { createContext, useContext } from 'react';
import { ColumnApiType } from '../service/column-api';
import { CardApiType } from '../service/card-api';

type ApiContextType = {
  columnApi: ColumnApiType;
  cardApi: CardApiType;
};

const ApiContext = createContext<ApiContextType | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useApiContext = () => {
  const context = useContext(ApiContext);
  if (!context) {
    throw new Error('useColumnApiContext must be used within a ColumnApiContextProvider');
  }
  return context;
};

export const ApiProvider = ({
  children,
  value,
}: {
  children: React.ReactNode;
  value: ApiContextType;
}) => {
  return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
};
