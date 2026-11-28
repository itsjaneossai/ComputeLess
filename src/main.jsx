import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import SolanaProvider from "./components/SolanaProvider.jsx";
import PollarProvider from "./components/PollarProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PollarProvider>
      <SolanaProvider>
        <App />
      </SolanaProvider>
    </PollarProvider>
  </StrictMode>
);