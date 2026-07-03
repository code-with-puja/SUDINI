import React, { useEffect, useState } from "react";

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(items);
  }, []);

  return (
    <div className="pt-24 px-6 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <p>No books in wishlist</p>
      ) : (
        <div className="grid md:grid-cols-4 gap-6">
          {wishlist.map((book, index) => (
            <div
              key={index}
              className="bg-white shadow rounded-lg p-4"
            >
              <img
                src={book.image}
                alt={book.title}
                className="h-60 w-full object-contain"
              />

              <h3 className="font-bold mt-3">
                {book.title}
              </h3>

              <p>{book.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;