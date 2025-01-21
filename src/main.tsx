import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ModalsProvider, useModals } from "@/modals";
import { Board } from "@/board";

const Root = () => {
  const modalsService = useModals();

  return (
    <ModalsProvider value={modalsService}>
      <Board />
    </ModalsProvider>
  );
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
