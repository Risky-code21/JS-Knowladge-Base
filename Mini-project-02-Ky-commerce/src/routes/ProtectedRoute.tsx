import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  // Mengambil data is Login context
  const { isLogin } = useAuth();
  // Mengambil url saat ini
  const location = useLocation();
  // console.log({ isLogin, tipe: typeof isLogin });

  // Jika pengguna belum terdeteksi login, kembalikan element Navigate dan replace url saat ini dengan url /login
  if (!isLogin) {
    return <Navigate to={"/login"} state={{ from: location }} replace />;
  }

  // Jika user sudah login, kembalikan outlet untuk menampung nilai kembalian dari setiap route yang di proteksi
  return <Outlet />;
}
