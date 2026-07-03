import React from "react";
import { Outlet } from "react-router-dom";
import VendorSidebar from "../../vender/components/VenderSidebar.jsx";

const VenderLayout = () => {
  return (
    <div className="flex">
      <VendorSidebar />

      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
};

export default VenderLayout;