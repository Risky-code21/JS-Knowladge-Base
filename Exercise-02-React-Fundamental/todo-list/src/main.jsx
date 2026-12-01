import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import Container from "../component/Container";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "sans-serif" }}>
      <Container />
    </div>
  </StrictMode>,
);
