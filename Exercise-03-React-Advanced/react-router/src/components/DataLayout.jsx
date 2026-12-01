import { Outlet } from "react-router";

export default function DataLayout() {
  return (
    <div>
      <header>
        <h1>Hallo dari index data</h1>
      </header>
      {/* Penggunaan Outlet props untuk membuat hierarki path yang lebih struktur dalam nexted routing */}
      <section>
        <Outlet />
      </section>
      <footer>
        <p>Footer index data</p>
      </footer>
    </div>
  );
}
