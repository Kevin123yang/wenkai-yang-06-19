import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { AuthProvider } from "./features/auth/context/AuthContext";

createRoot(document.getElementById("root")!).render(
  <AuthProvider>

  <StrictMode>
    <App />
  </StrictMode>,
  </AuthProvider>
);
