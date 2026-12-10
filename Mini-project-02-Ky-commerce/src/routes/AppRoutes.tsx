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

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/" element={<AppLayOut />}>
          {/* Eksplorasi pengguna */}
          {/* Home page */}
          <Route index element={<HomePage />}></Route>
          {/* Product detail page*/}
          <Route path="product-detail" element={<ProductDetailPage />}></Route>

          {/* Pada pengembangan selanjutnya, masukan ke route protected */}
          {/* Alur traansaksi */}
          {/* Checkout Page */}
          <Route path="checkout" element={<CheckoutPage />}></Route>
          {/* Chcekout success page */}
          <Route
            path="checkout-success"
            element={<CheckoutSuccessPage />}
          ></Route>

          {/* Manajemen akun & arsip */}
          {/* Cart page */}
          <Route path="cart" element={<CartPage />}></Route>
          {/* Order Page */}
          <Route path="orders" element={<OrderPage />}></Route>
          {/* Profile page */}
          <Route path="profile" element={<ProfilePage />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
