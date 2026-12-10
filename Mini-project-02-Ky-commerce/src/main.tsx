import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router";
import Footer from "./components/Footer";
import AppLayOut from "./layouts/AppLayOut";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <div className="p-8 ">
        <Routes>
          <Route path="/navbar" element={<AppLayOut />}>
            <Route
              path="sigma"
              element={
                <>
                  <h1>Halo dunia</h1>
                  <p>Ini adalah ky commerce</p>
                </>
              }
            ></Route>
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  </StrictMode>,
);
