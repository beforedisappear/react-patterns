import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { TasksModalProvider } from "./tasks-modal/context/tasks-modal-provider.tsx";
import { APIContextProvider } from "./context/api-context-provider.tsx";
import { APIService } from "./services/api.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <APIContextProvider value={APIService}>
      <TasksModalProvider>
        <App />
      </TasksModalProvider>
    </APIContextProvider>
  </StrictMode>,
);
