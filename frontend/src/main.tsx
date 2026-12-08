import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import DocuSyncApp from "./DocuSyncApp.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DocuSyncApp />
  </StrictMode>,
);
