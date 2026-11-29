import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Timer from "../component/Timer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "sans-serif" }}>
      <Timer />
    </div>
  </StrictMode>,
);
