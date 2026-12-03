import { Outlet } from "react-router";
import { useSmartScroll } from "../hooks/useSmartScroll";

export default function RootLayout() {
  useSmartScroll("smooth");
  return (
    <div>
      <h1>Root Layout</h1>
      <Outlet />
      <p>Ini adalah root layout</p>
    </div>
  );
}
