import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

interface LocationState {
  from?: { pathname: string };
}

export function GuestRoute() {
  const { isLogin } = useAuth();
  const location = useLocation();

  if (isLogin) {
    const from = (location.state as LocationState | null)?.from?.pathname;
    const target = from && from !== "/login" ? from : "/";
    return <Navigate to={target} replace />;
  }

  return <Outlet />;
}
