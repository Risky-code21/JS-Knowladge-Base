import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import ProfileApp from "../component/ProfileApp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "sans-serif" }}>
      <ProfileApp />
    </div>
  </StrictMode>,
);
