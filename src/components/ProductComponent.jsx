import React from "react";
import products from "../data";
import { Link } from "react-router-dom";

const ProductComponent = () => {
  return (
    <section className="text-gray-600 mt-10 ml-35 rounded bg-gray-100 w-270 body-font">
      <div className="text-2xl p-10">My Smart Basket</div>

      <div className="container px-5 py-1 mx-auto">
        <div className="flex flex-wrap -m-4 ml-10 gap-10">

          {products.map((product) => (
            <div
              key={product.id}
              className="w-50 p-4 ml-2 bg-white rounded"
            >
              {/* Image */}
              <div className="w-40 h-40 flex items-center justify-center rounded border border-gray-200">
               <Link to={`/single-component/${product.id}`}>
                <img
                  alt={product.name}
                  className="object-cover w-35 h-35"
                  src={`./${product.image.replace(".jpg", "")}`}
                />
               </Link>
              </div>

              {/* Details */}
              <div className="mt-4">
                <h3 className="text-gray-500 text-xs tracking-widest mb-1">
                  CATEGORY
                </h3>

                <h2 className="text-gray-900 text-lg font-medium">
                  {product.name}
                </h2>

                <p className="mt-1">
                  {product.pricePerKg} Rs/{product.unit}
                </p>

                <button
                  disabled={!product.inStock}
                  className={`border w-30 mt-2 rounded
                    ${
                      product.inStock
                        ? "border-red-400 text-red-400 hover:bg-red-400 hover:text-white"
                        : "border-gray-300 text-gray-400 cursor-not-allowed"
                    }`}
                >
                  {product.inStock ? "Add" : "Out of Stock"}
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ProductComponent;
