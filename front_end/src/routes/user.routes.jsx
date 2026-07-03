import { Route } from "react-router-dom";
import UserLayout from "../layout/userlayout/UserLayout";
import HomePage from "../user/pages/HomePage";
import ShopPage from "../user/pages/ShopPage";
import CategoriesPage from "../user/pages/CategoriesPage";
import ContactPage from "../user/pages/ContactPage";
import UserProtectedRoute from "./UserProtectedRoute";
import LoginPage from "../user/pages/UserLoginPage.jsx";
import SignupPage from "../user/pages/UserRegisterPage.jsx";
import CartPage from "../user/pages/CartPage.jsx";
import CheckoutPage from "../user/pages/CheckoutPage.jsx";
import WishlistPage from "../user/pages/WishlistPage";
import OrderSuccessPage from "../user/pages/OrderSuccessPage.jsx";
import MyOrdersPage from "../user/pages/MyOrderPage.jsx";
import ProfilePage from "../user/pages/ProfilePage.jsx";
import VerifyOtpPage from "../user/pages/VerifyOtpPage";
import EditProfilePage from "../user/pages/EditProfilePage.jsx";


const UserRoutes = (
  <Route path="/" element={<UserLayout />}>
    <Route index element={<HomePage />} />
    <Route path="home" element={<HomePage />} />


    <Route path="shop" element={<ShopPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<SignupPage />} />
    <Route path="/profile" element={<ProfilePage />} />
    <Route path="/profile/update" element={<EditProfilePage />}/>

    <Route element={<UserProtectedRoute />}>


    </Route>
    <Route path="/orders" element={<MyOrdersPage />} />


    <Route path="categories" element={<CategoriesPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="cart" element={<CartPage />} />
    <Route path="checkout" element={<CheckoutPage />} />
    <Route path="wishlist" element={<WishlistPage />} />
    <Route
      path="/order-success"
      element={<OrderSuccessPage />}
    />
    <Route
      path="/verify-otp"
      element={<VerifyOtpPage />}
    />
  </Route>

);

export default UserRoutes;