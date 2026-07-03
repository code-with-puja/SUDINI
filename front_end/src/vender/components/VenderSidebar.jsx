import React from "react";
import { Link } from "react-router-dom";

const VendorSidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-indigo-700 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">
        Velora Vendor
      </h1>

      <nav className="flex flex-col gap-4">
        <Link to="/vender/add-book">
          Add Book
        </Link>

        <Link to="/vender/manage-books">
          Manage Books
        </Link>

        <Link to="/vender/inventory">
          Inventory
        </Link>

        <Link to="/vender/orders">
          Orders
        </Link>

        <Link to="/vender/reports">
          Sales Reports
        </Link>

        <Link to="/vender/profile">
          Profile
        </Link>
      </nav>
    </div>
  );
};

export default VendorSidebar;