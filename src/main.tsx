import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import Seo from "./components/Seo";
import AppRoutes from "./routes";

const container = document.getElementById("root");
if (!container) throw new Error("Root element #root was not found");

const app = (
  <StrictMode>
    <BrowserRouter>
      <Seo />
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages ship with markup already in #root — hydrate them.
// Dev/preview without prerender starts from an empty container.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
