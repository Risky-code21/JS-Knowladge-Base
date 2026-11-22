import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AlertButtonV1, AlertButtonV2 } from "../Component/AlertButton.jsx";
import ToolBar from "../Component/ToolBar.jsx";
import GreetingForm from "../Component/GreetingForm.jsx";
import CounterButton from "../Component/CounterButton.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        marginTop: "20px",
      }}
    >
      <div
        style={{
          fontFamily: "sans-serif",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        Testing react langsung di main.js
      </div>
      {/* Alert button V1 tanpa custom handler yang diberikan dari parents element  */}
      <AlertButtonV1
        key={Math.random()}
        text="Please klik wok"
        message="Nice, rispek banget aku wok"
      />

      {/* Alert button V2 dengan custom handler yang diberikan dari parents element */}
      <AlertButtonV2
        key={Math.random()}
        text="Please jangan dihitamkan wok"
        clickEvent={function (e) {
          alert(`nih element lu wok: ${e.target}.`);
        }}
      />

      {/* Hint component untuk menunjukan bagaimana event propagation bekerja */}
      <ToolBar />

      {/* Side effect berdasarkan form submission */}
      <GreetingForm />

      {/* Counting value sebelum menggunakan state */}
      <CounterButton />
    </div>
  </StrictMode>,
);
