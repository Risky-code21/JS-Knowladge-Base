import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.jsx";
import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counterSlice.js";
import CounterApp from "./Counter.jsx";
import noteSlice from "./Note-app/noteSlice.js";
import NoteList from "./Note-app/NoteList.jsx";
import NoteForm from "./Note-app/NoteForm.jsx";

const store = configureStore({
  reducer: {
    counter: counterSlice,
    notes: noteSlice,
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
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

            {/* Note app */}
            <Route path="/note">
              <Route index element={<NoteList />} />
              <Route path="form" element={<NoteForm />} />
              <Route path="update/:id" element={<NoteForm />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </div>
  </StrictMode>,
);
