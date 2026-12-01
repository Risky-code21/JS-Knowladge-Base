import { useRef } from "react";

export function AlertButtonV1({
  text = "Click Me!",
  message = "Button clicked! 📍",
}) {
  const counter = useRef(0);

  // Predefined default style untuk alert button
  const defaultStyle = {
    fontFamil: "sans-serif",
    fontSize: "16px",
    padding: "6px 10px",
    borderRadius: "10px",
    margin: "10px 0px",
  };

  {
    /* Menginisialisasi event handle pertama pada jsx */
  }
  return (
    // Menggunakan spread operator untuk menggabungkan defaultStyle dengan style tambahan */}
    <button
      style={{ ...defaultStyle, outline: "none" }}
      onClick={() => alert(`counter sekarang: ${counter.current++} `)}
    >
      Klik button untuk melihat ref
    </button>
  );
}

// Tidak perlu props message alert karena event handle sepenuhnya dicustom dari parents
export function AlertButtonV2({ text = "Click Me!", clickEvent }) {
  // Predefined default style untuk alert button
  const defaultStyle = {
    fontFamil: "sans-serif",
    fontSize: "16px",
    padding: "6px 10px",
    borderRadius: "10px",
    margin: "10px 0px",
  };

  {
    /* Menginisialisasi event handle kedua pada jsx */
  }
  return (
    // Menggunakan spread operator untuk menggabungkan defaultStyle dengan style tambahan */}
    <button
      style={{
        ...defaultStyle,
        border: "none",
        outline: "none",
        backgroundColor: "black",
        color: "white",
      }}
      onClick={clickEvent}
    >
      {text}
    </button>
  );
}
