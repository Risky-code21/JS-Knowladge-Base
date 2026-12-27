import { BrowserRouter, Route, Routes } from "react-router";
import LoginPage from "../pages/LoginPage";
import AppLayOut from "../layouts/AppLayOut";
import ProductDetailPage from "../pages/ProductDetailPage";
import CartPage from "../pages/CartPage";
import OrderPage from "../pages/OrdersPage";
import HomePage from "../pages/HomePage";
import CheckoutPage from "../pages/CheckoutPage";
import ProfilePage from "../pages/ProfilePage";
import CheckoutSuccessPage from "../pages/CheckoutSuccess";
import ProtectedRoute from "./ProtectedRoute";
import { GuestRoute } from "./GuestRoute";
import OrderDetailPage from "../pages/OrderDetailPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route path="/" element={<AppLayOut />}>
          {/* Public routes */}
          {/* Eksplorasi pengguna */}
          {/* Home page */}
          <Route index element={<HomePage />}></Route>
          {/* Product detail page*/}
          <Route path="product/:slug" element={<ProductDetailPage />}></Route>

          {/* Protected routes */}
          {/* Alur traansaksi */}
          {/* Checkout Page */}
          <Route element={<ProtectedRoute />}>
            <Route path="checkout" element={<CheckoutPage />}></Route>
            {/* Chcekout success page */}
            <Route
              path="/checkoutsuccess/:orderId"
              element={<CheckoutSuccessPage />}
            />

            {/* Manajemen akun & arsip */}
            {/* Cart page */}
            <Route path="cart" element={<CartPage />}></Route>
            {/* Order Page */}
            <Route path="orders" element={<OrderPage />}></Route>
            <Route
              path="/orders/:orderId"
              element={<OrderDetailPage />}
            ></Route>
            {/* Profile page */}
            <Route path="profile" element={<ProfilePage />}></Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
