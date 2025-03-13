import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ApiProvider, AppRouter } from "./app/providers";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApiProvider>
      <AppRouter />
    </ApiProvider>
  </StrictMode>,
);
