import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBook,
  FaLaptopCode,
  FaBrain,
  FaGraduationCap,
  FaBriefcase,
  FaFlask,
  FaGlobe,
  FaChild,
} from "react-icons/fa";

const categories = [
  {
    name: "Fiction",
    icon: <FaBook />,
    books: "120 Books",
  },
  {
    name: "Technology",
    icon: <FaLaptopCode />,
    books: "85 Books",
  },
  {
    name: "Self Help",
    icon: <FaBrain />,
    books: "60 Books",
  },
  {
    name: "Education",
    icon: <FaGraduationCap />,
    books: "140 Books",
  },
  {
    name: "Business",
    icon: <FaBriefcase />,
    books: "75 Books",
  },
  {
    name: "Science",
    icon: <FaFlask />,
    books: "90 Books",
  },
  {
    name: "History",
    icon: <FaGlobe />,
    books: "50 Books",
  },
  {
    name: "Children",
    icon: <FaChild />,
    books: "40 Books",
  },
];

const CategoriesPage = () => {
  const navigate = useNavigate();


  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Book Categories
        </h1>
        <p className="text-lg">
          Explore books by your favorite category
        </p>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              onClick={() =>
                navigate(
                  `/shop?category=${encodeURIComponent(category.name)}`
                )
              }
              className="bg-white shadow-md rounded-xl p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"
            >
              <div className="text-5xl text-indigo-600 mb-4 flex justify-center">
                {category.icon}
              </div>

              <h2 className="text-xl font-bold mb-2">
                {category.name}
              </h2>

              <p className="text-gray-500 mb-4">
                {category.books}
              </p>

              <button
                onClick={() =>
                  navigate(
                    `/shop?category=${encodeURIComponent(category.name)}`
                  )
                }
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
              >
                Browse
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default CategoriesPage;