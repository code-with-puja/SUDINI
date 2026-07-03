import { BrowserRouter, Routes } from "react-router-dom";
import UserRoutes from "./user.routes";
import AdminRoutes from "./admin.routes";
import VenderRoutes from "./vender.routes";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {UserRoutes}
        {AdminRoutes}
        {VenderRoutes}
      </Routes>
    </BrowserRouter>
  )
}
export default AppRoutes;