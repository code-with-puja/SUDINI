import { Navigate, Outlet } from "react-router-dom";

const AdminProtectedRoute = () => {
  const isAdminLoggedIn =
    localStorage.getItem("adminLoggedIn") === "true";

  return isAdminLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/admin/login" replace />
  );
};

export default AdminProtectedRoute;