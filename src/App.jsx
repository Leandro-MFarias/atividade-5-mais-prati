import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ModalProvider } from "./context/useModalContext";
import { AppRoutes } from "./routes/routes";
import { FavoriteProviter } from "./context/useFavorite";

const queryClient = new QueryClient();

export function App() {
  return (
    <FavoriteProviter>
      <QueryClientProvider client={queryClient}>
        <ModalProvider>
          <AppRoutes />
        </ModalProvider>
      </QueryClientProvider>
    </FavoriteProviter>
  );
}
