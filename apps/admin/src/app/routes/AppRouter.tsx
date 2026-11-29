import { BrowserRouter } from "react-router-dom";
// Routes
import { AppRoutes } from "./AppRoutes";
// Hooks
import { useAuthSync } from "@/hooks/useAuth";

export function AppRouter() {
  useAuthSync();

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
