import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/router.tsx";
import { AppProvider } from "./store/AppProvider.tsx";
import { AppModalProvider } from "./services/AppModalContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProvider>
      <AppModalProvider>
        <RouterProvider router={router} />
      </AppModalProvider>
    </AppProvider>
  </StrictMode>,
);
