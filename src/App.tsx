import { useModalService } from "./shared/hooks/use-modal-service.ts";
import { ModalProvider } from "./shared/hooks/use-modal.tsx";
import { BoardPage } from "./pages/board";

function App() {
  const modalService = useModalService();
  return (
    <ModalProvider value={modalService}>
      <BoardPage />
    </ModalProvider>
  );
}

export default App;
