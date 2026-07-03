import { Outlet } from "react-router-dom";
import AdminSidebar from "../../admin/components/AdminSidebar";
import AdminNavbar from "../../admin/components/AdminNavbar";

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />

      <div className="flex-1 flex flex-col">
        <AdminNavbar />

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;