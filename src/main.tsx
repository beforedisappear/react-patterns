import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

import { ColumnModalProvider } from '@/column-modal';
import { ApiProvider, cardApi, columnApi } from '@/shared/service';
import { CardModalProvider } from '@/card-modal';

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
