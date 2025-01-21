import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Board from "./board/components/board.tsx";
import { ModalsProvider, useModals } from "@/modals";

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
