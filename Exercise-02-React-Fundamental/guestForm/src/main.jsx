import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Form from "../component/Form";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "sans-serif" }}>
      <h1>Form untuk menguji useRef dengan fokus input</h1>
      <Form />
    </div>
  </StrictMode>,
);
