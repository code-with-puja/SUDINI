import axios from "axios";

export const addToCart = async (productId) => {
  return axios.post(
    "http://localhost:8800/api/cart/create",
    { productId },
    { withCredentials: true }
  );
};