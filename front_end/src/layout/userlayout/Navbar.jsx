import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logov.png";
import {
  FaShoppingCart,
  FaSearch,
  FaHeart,
  FaUser,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(
    Number(localStorage.getItem("wishlistCount")) || 0
  );
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const updateWishlist = () => {
      setWishlistCount(
        Number(localStorage.getItem("wishlistCount")) || 0
      );
    };

    window.addEventListener("storage", updateWishlist);

    return () => {
      window.removeEventListener("storage", updateWishlist);
    };
  }, []);

  useEffect(() => {
    const updateCart = () => {
      setCartCount(
        Number(localStorage.getItem("cartCount")) || 0
      );
    };

    window.addEventListener("storage", updateCart);

    return () => {
      window.removeEventListener("storage", updateCart);
    };
  }, []);

  // Check login status
  useEffect(() => {
    const checkLogin = () => {
      const status = localStorage.getItem("isLoggedIn");
      setIsLoggedIn(status === "true");
    };

    checkLogin();

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("storage"));

    setIsLoggedIn(false);

    navigate("/home");
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/home" className="flex items-center gap-3">
          <img
            src={logo}
            alt="SUDINI Logo"
            className="h-12 w-12 object-contain"
          />

          <div>
            <h1 className="text-3xl font-bold text-indigo-600">
              SUDINI
            </h1>

            <p className="text-gray-500">
              The Book Store
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/home" className="hover:text-indigo-600 font-medium">
            Home
          </Link>
          <Link to="/shop" className="hover:text-indigo-600 font-medium">
            Shop
          </Link>
          <Link to="/categories" className="hover:text-indigo-600 font-medium">
            Categories
          </Link>
          <Link to="/contact" className="hover:text-indigo-600 font-medium">
            Contact
          </Link>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 w-96">
          <input
            type="text"
            placeholder="Search books, products..."
            className="bg-transparent outline-none w-full"
          />
          <FaSearch className="text-gray-500" />
        </div>

        {/* Right Icons */}
        <div className="hidden md:flex items-center gap-6">

          {/* Wishlist */}
          <div
            onClick={() => navigate("/wishlist")}
            className="relative cursor-pointer hover:text-red-500"
          >
            <FaHeart size={20} />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              {wishlistCount}
            </span>
          </div>

          {/* Cart */}
          {/* Cart */}
          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer"
          >
            <FaShoppingCart size={22} />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              {cartCount}
            </span>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              <FaUser />
              <FaChevronDown size={12} />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-lg border z-50">

                {!isLoggedIn ? (
                  <>
                    <Link
                      to="/login"
                      className="block px-4 py-3 hover:bg-gray-100"
                    >
                      Login
                    </Link>

                    <Link
                      to="/signup"
                      className="block px-4 py-3 hover:bg-gray-100"
                    >
                      Sign Up
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/profile"
                      className="block px-4 py-3 hover:bg-gray-100"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      className="block px-4 py-3 hover:bg-gray-100"
                    >
                      My Orders
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </>
                )}

              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">

          {/* Search */}
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none w-full"
            />
            <FaSearch />
          </div>

          <Link to="/" className="block">
            Home
          </Link>

          <Link to="/shop" className="block">
            Shop
          </Link>

          <Link to="/categories" className="block">
            Categories
          </Link>

          <Link to="/contact" className="block">
            Contact
          </Link>

          <div className="flex items-center gap-3 cursor-pointer">
            <FaHeart />
            Wishlist
          </div>

          <div className="flex items-center gap-3 cursor-pointer">
            <FaShoppingCart />
            Cart
          </div>

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="block text-center w-full bg-indigo-600 text-white py-2 rounded-lg"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="block text-center w-full border border-indigo-600 text-indigo-600 py-2 rounded-lg"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/profile"
                className="block text-center w-full bg-indigo-600 text-white py-2 rounded-lg"
              >
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="w-full border border-red-500 text-red-500 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;