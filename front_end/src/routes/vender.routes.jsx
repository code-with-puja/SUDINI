import { Route } from "react-router-dom";

import VenderLayout from "../layout/venderlayout/VenderLayout.jsx";
import VendorProtectedRoute from "./VendorProtectedRoute.jsx";
import VenderLoginPage from "../vender/pages/VenderLoginPage.jsx";
import VenderRegisterPage from "../vender/pages/VenderRegisterPage.jsx";
import VendorVerifyOtpPage from "../vender/pages/VendorVerifyOtpPage.jsx";
import DashboardPage from "../vender/pages/DashboardPage";
import AddBookPage from "../vender/pages/AddBookPage";

const VenderRoutes = (
  <>
    {/* Login */}
    <Route path="/vender/login" element={<VenderLoginPage />} />
    <Route path="/vender/register" element={<VenderRegisterPage />} />
    <Route
  path="/vender/verify-otp"
  element={<VendorVerifyOtpPage />}
/>


    {/* Protected Routes */}
    <Route element={<VendorProtectedRoute />}>
      <Route path="/vender" element={<VenderLayout />}>
      <Route index element={<DashboardPage />} />
      <Route path="add-book" element={<AddBookPage />} />
        {/* <Route index element={<DashboardPage />} /> */}
      </Route>
    </Route>
  </>
);

export default VenderRoutes;