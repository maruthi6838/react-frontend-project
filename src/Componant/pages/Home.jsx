import React, { useState } from "react";
import Navbar from "../layout/Navbar";
import Cart from "../ui/Cart";

import laptop from "../../Assests/Laptop1.avif";
import shirt from "../../Assests/shirt.webp";
import tamata from "../../Assests/tamata.png";
import nike from "../../Assests/nike.webp";
import tshirt from "../../Assests/t-shirt.jpg";
import cable from "../../Assests/cable.jpg";
import mango from "../../Assests/mango.png";
import santhoor from "../../Assests/santhoor.jpeg";

function Home() {
    const [search, setSearch] = useState("");
    const [cartItems, setCartItems] = useState([]);

    const products = [
        { id: 1, price: 100, name: "Laptop", category: "Electrical", image: laptop },
        { id: 2, price: 100, name: "Shirt", category: "Clothing", image: shirt },
        { id: 3, price: 100, name: "Tamata", category: "Vegetable", image: tamata },
        { id: 4, price: 100, name: "Nike", category: "Shoes", image: nike },
        { id: 5, price: 100, name: "T-Shirt", category: "Clothing", image: tshirt },
        { id: 6, price: 100, name: "Cable", category: "Electrical", image: cable },
        { id: 7, price: 100, name: "Mango", category: "Fruits", image: mango },
        { id: 8, price: 100, name: "Santhoor", category: "Soap", image: santhoor }
    ];

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    const addToCart = (product) => {
        const existing = cartItems.find(item => item.id === product.id);

        if (existing) {
            setCartItems(
                cartItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }
    };

    const increaseQty = (id) => {
        setCartItems(
            cartItems.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCartItems(
            cartItems
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <>
            {/* <Navbar
                search={search}
                setSearch={setSearch}
                totalItems={totalItems}
            /> */}

            <Cart
                products={filteredProducts}
                addToCart={addToCart}
                cartItems={cartItems}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
                totalPrice={totalPrice}
            />
        </>
    );
}


export default Home;







