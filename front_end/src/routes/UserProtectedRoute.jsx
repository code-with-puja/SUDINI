import { Navigate, Outlet } from "react-router-dom";

const UserProtectedRoute = () => {
  const user = localStorage.getItem("user");

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
};

export default UserProtectedRoute;