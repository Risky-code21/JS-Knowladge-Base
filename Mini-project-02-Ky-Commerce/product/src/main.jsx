import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import ProductList from "./ProductList";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "sans-serif" }}>
      <ProductList />
    </div>
  </StrictMode>,
);
