import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import NoteApp from "../Component/NoteApp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "sans-serif" }}>
      <NoteApp />
    </div>
  </StrictMode>,
);
