<<<<<<< HEAD

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/Products";

const ProductDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(p => p.id === Number(id));

  if (!product) return <h2>Product Not Found</h2>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <button
        onClick={() => navigate("/")}
        className="mb-6 bg-black text-white px-4 py-2 rounded"
      >
        ← Back
      </button>

      <div className="bg-white p-8 rounded-lg shadow-lg">

        <div className="grid md:grid-cols-2 gap-10">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[400px] object-cover rounded-lg"
          />

          <div>
            <h2 className="text-2xl font-bold mb-4">
              {product.name}
            </h2>

            <p className="text-xl text-green-600 font-semibold mb-4">
              ₹{product.price}
            </p>

            <p className="text-gray-600">
              Fresh and high quality product.
            </p>
          </div>

        </div>
      </div>

      {/* Related Products */}
      <h3 className="text-2xl font-bold mt-16 mb-6">
        Related Products
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {products
          .filter(p => p.id !== product.id)
          .map(p => (
            <div
              key={p.id}
              onClick={() => navigate(`/product/${p.id}`)}
              className="bg-white p-4 rounded shadow cursor-pointer"
            >
              <img
                src={p.image}
                className="w-full aspect-square object-cover rounded"
              />
              <h4 className="mt-2 font-semibold">
                {p.name}
              </h4>
              <p className="text-green-600">₹{p.price}</p>
            </div>
          ))}

      </div>

=======
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {

  const [products, setProducts] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("ProductDetails Mounted");
    axios.get("https://fakestoreapi.com/products")
      .then((res) => {
        // console.log("API success:",res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        // console.log("API Error:", err);
      });
  }, []);

  const product = products.find(p => p.id === Number(id));

  if (!product) return <h2>Loading...</h2>;

  return (
    <div>
      <button onClick={() => navigate("/")}>Back</button>

      <h2>{product.title}</h2>
      <img src={product.image} width="200" />
      <p>₹{product.price}</p>
>>>>>>> 8dad94f (thurseday)
    </div>
  );
};

export default ProductDetails;