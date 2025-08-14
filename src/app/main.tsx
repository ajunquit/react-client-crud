import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import '../index.css';
import { CustomerRepoProvider } from "./providers/CustomerRepoProvider";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CustomerRepoProvider>
      <App />
    </CustomerRepoProvider>
  </StrictMode>,
)
