import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data";

const SingleComponent = () => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <div className="p-10 text-xl">Product not found</div>;
  }

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <Link to="/" className="text-blue-500 underline">
        ← Back to products
      </Link>

      <div className="mt-10 bg-white p-8 rounded flex gap-10">

        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-64 h-64 object-cover border rounded"
        />

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-gray-500 mt-2">{product.category}</p>

          <p className="mt-4 text-xl">
            Price: <strong>{product.pricePerKg} Rs/{product.unit}</strong>
          </p>

          <p className="mt-2">
            Status:{" "}
            <span
              className={
                product.inStock ? "text-green-600" : "text-red-500"
              }
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </p>

          <button
            disabled={!product.inStock}
            className={`mt-6 px-6 py-2 rounded ${
              product.inStock
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleComponent;
