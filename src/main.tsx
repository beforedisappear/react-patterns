import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ModalsProvider } from "./hooks/modals-context.tsx";
import { useModals } from "./services/modals.ts";

const Root = () => {
  const modalsService = useModals();

  return (
    <ModalsProvider value={modalsService}>
      <App />
    </ModalsProvider>
  );
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
