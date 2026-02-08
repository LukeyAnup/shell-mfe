import React, { Suspense } from "react";
import HomePage from "./pages/homePage";
import { AuthProvider } from "authMFE/AuthProvider";
import { HashRouter, Routes, Route } from "react-router-dom";
import { FavouritesProvider } from "productsMFE/FavouritesProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginPage = React.lazy(() => import("authMFE/LoginPage"));
const RegisterPage = React.lazy(() => import("authMFE/RegisterPage"));
const ProductsPage = React.lazy(() => import("productsMFE/ProductsPage"));
const ProductDetailPage = React.lazy(
  () => import("productsMFE/ProductDetailPage"),
);
const CartPage = React.lazy(() => import("productsMFE/CartPage"));
const CheckoutHistoryPage = React.lazy(
  () => import("productsMFE/CheckoutHistoryPage"),
);

import Navbar from "./components/navbar";
import ProtectedRoute from "authMFE/ProtectedRoute";

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <FavouritesProvider>
          <Navbar />
          <Suspense fallback={<div>Loading...</div>}>
            <div className="pt-16">
              <Routes>
                <Route element={<ProtectedRoute />}>
                  <Route index element={<HomePage />} />
                </Route>

                <Route path="/login" element={<LoginPage />} />

                <Route path="/register" element={<RegisterPage />} />

                <Route element={<ProtectedRoute />}>
                  <Route path="/products" element={<ProductsPage />} />

                  <Route path="/products/:id" element={<ProductDetailPage />} />

                  <Route path="/cart" element={<CartPage />} />

                  <Route
                    path="/checkout-history"
                    element={<CheckoutHistoryPage />}
                  />
                </Route>
              </Routes>
            </div>
          </Suspense>
          <ToastContainer position="top-right" autoClose={3000} />
        </FavouritesProvider>
      </AuthProvider>
    </HashRouter>
  );
}
