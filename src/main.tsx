import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { ApiProvider } from './hooks/use-api-context.tsx';
import { columnApi } from './service/column-api.ts';
import { cardApi } from './service/card-api.ts';
import { CardModalProvider } from './card-modal/index.ts';
import { ColumnModalProvider } from './column-modal/index.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApiProvider value={{ columnApi, cardApi }}>
      <ColumnModalProvider>
        <CardModalProvider>
          <App />
        </CardModalProvider>
      </ColumnModalProvider>
    </ApiProvider>
  </StrictMode>,
);
