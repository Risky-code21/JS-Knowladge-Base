import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function AppLayOut() {
  return (
    <div>
      {/* Element navbar */}
      <Navbar />

      {/* Element utama */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6">
        <Outlet />
      </main>

      {/* Element footer */}
      <Footer />
    </div>
  );
}
