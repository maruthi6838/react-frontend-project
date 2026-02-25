import React, { useState } from "react";

const Cart = ({
    products = [],
    addToCart,
    cartItems = [],
    increaseQty,
    decreaseQty,
    totalPrice
}) => {

    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProducts =
        selectedCategory === "All"
            ? products
            : products.filter(
                product => product.category === selectedCategory
            );

    return (
        <div className="py-12 px-6">

            <h1 className="text-2xl font-bold mb-6 text-center">
                All Category
            </h1>

            {/* Category Buttons */}
            <div className="flex justify-center gap-4 mb-6 flex-wrap">
                {["All", "Clothing", "Shoes", "Electrical", "Fruits", "Vegetable"]
                    .map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded ${selectedCategory === category
                                ? "text-green-700"
                                : "text-red-700 "
                                }`}
                        >
                            {category}
                        </button>
                    ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <div
                            key={product.id}
                            // className="border p-2 rounded shadow hover:shadow-lg transition"
                            className="border rounded-lg p-4 shadow-sm hover:shadow-xl transition duration-300"

                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full aspect-square object-cover"
                            />

                            <h2 className="font-semibold mt-2">
                                {product.name}
                            </h2>

                            <p className="text-sm text-gray-500">
                                {product.category}
                            </p>

                            <p className="font-bold text-green-600">
                                ₹{product.price}
                            </p>

                            <button
                                onClick={() => addToCart(product)}
                                className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center text-red-500 font-semibold">
                        No Products Found
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
