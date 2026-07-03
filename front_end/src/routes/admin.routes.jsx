import { Route } from "react-router-dom";

import AdminLayout from "../layout/adminlayout/AdminLayout.jsx";
import AdminProtectedRoute from "./AdminProtectedRoute.jsx";
import AdminLoginPage from "../admin/pages/AdminLoginPage.jsx";
import AdminRegisterPage from "../admin/pages/AdminRegisterPage.jsx";
import AdminVerifyOtpPage from "../admin/pages/AdminVerifyOtpPage";
import Dashboard from "../admin/pages/DashboardPage.jsx";
import Users from "../admin/pages/UsesrsPage.jsx";
import Vendors from "../admin/pages/VendorsPage.jsx";
import Products from "../admin/pages/ProductsPage.jsx";
import Orders from "../admin/pages/Orders.jsx";
import Settings from "../admin/pages/Settings.jsx";

const AdminRoutes = (
  <>
    {/* Login */}
    <Route path="/admin/login" element={<AdminLoginPage />} />
    <Route path="/admin/register" element={<AdminRegisterPage />} />
    <Route
      path="/admin/verify-otp"
      element={<AdminVerifyOtpPage />}
    />

    {/* Protected Routes */}
    <Route element={<AdminProtectedRoute />}>
    <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<Dashboard />} />
  <Route path="users" element={<Users />} />
  <Route path="vendors" element={<Vendors />} />
  <Route path="products" element={<Products />} />
  <Route path="orders" element={<Orders />} />
      </Route>
    </Route>

  </>
);

export default AdminRoutes;