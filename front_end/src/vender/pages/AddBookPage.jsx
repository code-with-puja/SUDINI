import React, { useState } from "react";
import axios from "axios";

const AddBookPage = () => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    price: "",
    stock: "",
    image: "",
  });

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submit button clicked");
    console.log("Book Data:", book);

    try {
      console.log("Sending Request...");

      const response = await axios.post(
        "http://localhost:8800/api/product/create",
        {
          title: book.title,
          author: book.author,
          description: book.description,
          category: book.category,
          price: Number(book.price),
          stock: Number(book.stock),
          images: [book.image],
        },
        {
          withCredentials: true,
        }
      );

      console.log("Success Response:", response.data);

      alert("Book Added Successfully");

      setBook({
        title: "",
        author: "",
        description: "",
        category: "",
        price: "",
        stock: "",
        image: "",
      });
    } catch (error) {
      console.error("Axios Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response Data:", error.response.data);

        alert(
          error.response.data.message ||
            "Failed To Add Book"
        );
      } else {
        alert("Server Connection Failed");
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg mt-10">
      <h1 className="text-3xl font-bold mb-8 text-indigo-600">
        Add New Book
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-5"
      >
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={book.category}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={book.price}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={book.stock}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={book.image}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={book.description}
          onChange={handleChange}
          className="border p-3 rounded-lg md:col-span-2"
          rows="5"
          required
        />

        <button
          type="submit"
          className="bg-indigo-600 text-white py-3 rounded-lg md:col-span-2"
        >
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBookPage;