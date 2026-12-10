import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <div className="p-8 ">
        <Routes>
          <Route path="/navbar" element={<Navbar />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  </StrictMode>,
);
