import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {

  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log("API Error:", err);
      });
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="p-8">
      <button onClick={() => navigate("/")}>Back</button>

      <h2>{product.title}</h2>
      <img src={product.image} width="200" alt={product.title} />
      <p>₹{product.price}</p>
      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetails;