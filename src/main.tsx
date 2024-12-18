import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { StoreProvider } from "./shared/store";
import { App } from "./app";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
);
