import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <aside className="w-64 bg-black text-white h-screen flex flex-col">
      <div className="p-6 text-3xl font-bold border-b border-gray-700">
        Admin Panel
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-4">
          <li><Link to="/admin">Dashboard</Link></li>
          <li><Link to="/admin/users">Users</Link></li>
          <li><Link to="/admin/vendors">Vendors</Link></li>
          <li><Link to="/admin/products">Products</Link></li>
          <li><Link to="/admin/orders">Orders</Link></li>
          <li><Link to="/admin/settings">Settings</Link></li>
        </ul>
      </nav>

      <button className="m-4 bg-red-500 p-3 rounded">
        Logout
      </button>
    </aside>
  );
};

export default AdminSidebar;