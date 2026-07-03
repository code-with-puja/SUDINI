import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaBook,
  FaLaptop,
  FaGraduationCap,
  FaLightbulb,
  FaStar,
} from "react-icons/fa";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    price: "₹399",
    image:
      "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg",
  },
  {
    id: 2,
    title: "Rich Dad Poor Dad",
    price: "₹299",
    image:
      "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg",
  },
  {
    id: 3,
    title: "The Psychology of Money",
    price: "₹499",
    image:
      "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
  },
  {
    id: 4,
    title: "Deep Work",
    price: "₹350",
    image:
      "https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg",
  },
];

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <section
        className="h-[500px] bg-cover bg-center relative flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center z-10 px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Your Next Favorite Book
          </h1>

          <p className="text-xl mb-8">
            Explore thousands of books at amazing prices
          </p>

          <Link
            to="/shop"
            className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-lg text-lg transition"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Browse Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div
            onClick={() => navigate("/shop?category=Fiction")}
            className="bg-white shadow rounded-xl p-8 text-center hover:shadow-xl transition cursor-pointer"
          >
            <FaBook className="text-4xl mx-auto text-indigo-600 mb-4" />
            <h3 className="font-semibold">Fiction</h3>
          </div>

          <div
            onClick={() => navigate("/shop?category=Education")}
            className="bg-white shadow rounded-xl p-8 text-center hover:shadow-xl transition cursor-pointer"
          >
            <FaGraduationCap className="text-4xl mx-auto text-indigo-600 mb-4" />
            <h3 className="font-semibold">Education</h3>
          </div>

          <div
            onClick={() => navigate("/shop?category=Self Help")}
            className="bg-white shadow rounded-xl p-8 text-center hover:shadow-xl transition cursor-pointer"
          >
            <FaLightbulb className="text-4xl mx-auto text-indigo-600 mb-4" />
            <h3 className="font-semibold">Self Help</h3>
          </div>

          <div
            onClick={() => navigate("/shop?category=Technology")}
            className="bg-white shadow rounded-xl p-8 text-center hover:shadow-xl transition cursor-pointer"
          >
            <FaLaptop className="text-4xl mx-auto text-indigo-600 mb-4" />
            <h3 className="font-semibold">Technology</h3>
          </div>

        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Featured Books
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {books.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-xl shadow hover:shadow-2xl overflow-hidden transition"
            >
              <img
                src={book.image}
                alt={book.title}
                className="h-72 w-full object-contain bg-white p-4"
              />

              <div className="p-5">
                <h3 className="font-bold text-lg">{book.title}</h3>
                <p className="text-gray-500">{book.author}</p>

                <div className="flex text-yellow-400 my-3">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <p className="text-indigo-600 font-bold text-xl">
                  {book.price}
                </p>

                <button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OFFER SECTION */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-20 text-center">
        <h2 className="text-4xl font-bold">
          Flat 50% OFF on Best Sellers
        </h2>

        <p className="mt-4 text-lg">
          Limited Time Offer. Grab your books now!
        </p>

        <Link
          to="/shop"
          className="inline-block mt-6 bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold"
        >
          Explore Deals
        </Link>
      </section>
    </div>
  );
};

export default HomePage;