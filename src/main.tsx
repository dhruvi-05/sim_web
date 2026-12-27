import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AccessProvider } from "./lib/access";
import { AuthProvider } from "./lib/auth";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AccessProvider>
          <App />
        </AccessProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
