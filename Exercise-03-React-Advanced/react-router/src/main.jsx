import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import About from "./components/About";
import Home from "./components/Home";
import Users from "./components/Users";
import Sallery from "./components/Sallery";
import Data from "./components/Data";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.4" }}>
      <BrowserRouter>
        {/* General routing react */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Nested routing */}
          <Route path="/data">
            {/* Index routing (Halaman default dari path /data sebelum ada suffix lainnya) */}
            <Route index element={<Data />} />
            <Route path="users" element={<Users />} />
            <Route path="sallery" element={<Sallery />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  </StrictMode>,
);
