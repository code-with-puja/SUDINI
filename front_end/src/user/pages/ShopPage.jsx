import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";
import { addToCart } from "../../services/cartServices";
import axios from "axios";



const ShopPage = () => {

  const [books, setBooks] = useState([]);


  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8800/api/product/"
      );

      setBooks(res.data.products);

      console.log(res.data.products[0]);
    } catch (error) {
      console.log(error);
    }
  };

  const category = searchParams.get("category");

  const filteredBooks = category
    ? books.filter(
      (book) =>
        book.category.toLowerCase() === category.toLowerCase()
    )
    : books;
  const handleAddToCart = (book) => {

    try {


      console.log(res.data);

      alert("Added To Cart");
    } catch (error) {
      console.log(error);
      alert("Failed");
    }


    // Get old cart
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    // Add new item
    existingCart.push(book);

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(existingCart));

    // Update cart count
    localStorage.setItem("cartCount", existingCart.length);

    // Refresh navbar count
    window.dispatchEvent(new Event("storage"));

    alert(`${book.title} added to cart`);
  };
  const handleAddToWishlist = (book) => {
    const existingWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    existingWishlist.push(book);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(existingWishlist)
    );

    localStorage.setItem(
      "wishlistCount",
      existingWishlist.length
    );

    window.dispatchEvent(new Event("storage"));

    alert(`${book.title} added to wishlist`);
  };
  return (
    <div className="bg-gray-100 min-h-screen pt-24 px-6">

      <h1 className="text-3xl font-bold mb-2">
        {category ? `${category} Books` : "All Books"}
      </h1>

      <p className="text-gray-500 mb-8">
        {filteredBooks.length} books available
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book._id}
            className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden"
          >
            {/* Book Image */}
            <img
              src={book.images?.[0]}
              alt={book.title}
              className="h-72 w-full object-contain bg-white p-3"
            />

            {/* Book Info */}
            <div className="p-4">
              <h2 className="text-lg font-semibold">{book.title}</h2>
              <p className="text-gray-500 text-sm">{book.author}</p>

              {/* Rating */}
              <div className="flex text-yellow-400 my-2">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              {/* Price */}
              <p className="text-indigo-600 font-bold text-lg">
                ₹{book.price}
              </p>
              <button
                onClick={() => handleAddToWishlist(book)}
                className="w-full border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-500 hover:text-white mb-2 flex items-center justify-center gap-2"
              >
                <FaHeart />
                Wishlist
              </button>

              {/* Add to Cart */}
              <button
                onClick={() => handleAddToCart(book)}
                className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"
              >
                <FaShoppingCart />
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopPage;