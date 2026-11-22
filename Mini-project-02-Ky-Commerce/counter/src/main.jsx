import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Counter from "../component/Counter";
import { HiddenAbleCounter } from "../component/HiddenAbleCounter";
import ResetCounter from "../component/ResetCounter";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div
      style={{
        fontFamily: "sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h1>Halo dari counter</h1>

      <br></br>

      {/* Counter yang tidak bisa dihide */}
      <div>
        <div>
          <h2>Ini adalah component yang tidak bisa di hide 🤯</h2>
          <p>
            State tidak akan bisa direset untuk saat ini, karena component masih
            tercatat di react DOM tree
          </p>
        </div>

        <Counter orderNum={1} />
        <Counter orderNum={2} />
      </div>

      <br></br>

      {/* Counter yang bisa dihide */}
      <div>
        <div>
          <h2>Ini adalah component yang tidak bisa di hide 🤯</h2>
          <p>
            State bisa direset karena component sepenuhnya dihilangkan dari
            react DOM tree
          </p>
        </div>

        <HiddenAbleCounter />
      </div>

      {/* Elemen counter yang bisa digunakan untuk melihat bagaimana perilaku react dalam mereset state */}
      <ResetCounter />
    </div>
  </StrictMode>,
);
