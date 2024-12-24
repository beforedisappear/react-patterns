import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Trello } from "./modules/trello/ui";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/*<App />*/}
    <Trello />
  </StrictMode>,
);
