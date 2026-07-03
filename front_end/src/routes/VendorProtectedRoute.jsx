import { Navigate, Outlet } from "react-router-dom";

const VendorProtectedRoute = () => {
  const isVendorLoggedIn = true;

  return isVendorLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/vender/login" replace />
  );
};

export default VendorProtectedRoute;