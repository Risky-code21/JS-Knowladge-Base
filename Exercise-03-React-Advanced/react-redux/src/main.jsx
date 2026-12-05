import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.jsx";
import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counterSlice.js";
import CounterApp from "./Counter.jsx";

const store = configureStore({
  reducer: {
    counter: counterSlice,
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route
            path="/counter"
            element={
              // Kita bisa menambahkan beberapa komponen CounterApp sekaligus, karena kita sudah menggunakan Redux, maka state counter akan tetap sama di semua komponen CounterApp yang ada.
              <>
                <CounterApp />
                <CounterApp />
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
