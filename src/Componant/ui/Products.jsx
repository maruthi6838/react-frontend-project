import React from 'react'
import { useNavigate } from 'react-router-dom';
import { products } from '../data/Products';

const Products = () => {

    const navigate = useNavigate();

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-3xl font-bold mb-8 text-center">
                Products List
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {products.map(product => (
                    <div
                        key={product.id}
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="bg-white p-4 rounded-lg shadow-xl "
                    >
                        <img
                            src={product.image}
                            alt=""
                            className="w-full aspect-square object-cover rounded-md hover:scale-110 transition-transform duration-200"
                        />

                        <h3 className="mt-3 font-semibold text-lg">
                            {product.name}
                        </h3>

                        <p className="text-green-600 font-bold">
                            ₹{product.price}
                        </p>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default Products;