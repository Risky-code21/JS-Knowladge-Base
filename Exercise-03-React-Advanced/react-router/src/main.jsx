import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import About from "./components/About";
import Home from "./components/Home";
import Users from "./components/Users";
import Sallery from "./components/Sallery";
import DataLayOut from "./components/DataLayout";
import ProductDetails from "./components/ProductDetails";
import Images from "./components/Images";
import NotFound from "./components/NotFound";
import ProductSearch from "./components/ProductSearch";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.4" }}>
      <BrowserRouter>
        {/* General routing react */}
        <Routes>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/images/*" element={<Images />} />

          {/* Nested routing */}
          <Route path="/data" element={<DataLayOut />}>
            {/* Index routing (Halaman default dari path /data sebelum ada suffix lainnya) */}
            {/* <Route index element={<Data />} /> */}
            <Route path="users" element={<Users />} />
            <Route path="sallery" element={<Sallery />} />

            {/* Menggunakan dynamic route untuk mengambil parameter dari URL */}
            <Route path="product/:id/:name" element={<ProductDetails />} />
            <Route path="product/search" element={<ProductSearch />} />
          </Route>

          {/* Fallback route ketika halaman yang dicari melalui URL tidak ditemukan */}
          <Route path="/*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  </StrictMode>,
);
