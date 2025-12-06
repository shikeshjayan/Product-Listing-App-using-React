import React from "react";

// ProductCard component displays individual product details
const ProductCard = ({ product }) => {
  return (
    // Card container with background, rounded corners, shadow, max width, and hover effects
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm w-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

      {/* IMAGE SECTION */}
      <div className="relative overflow-hidden bg-gray-200 h-64">
        {/* Product image with cover fit and zoom-on-hover effect */}
        <img
          src={product.thumbnail}
          alt="Product"
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        {/* SALE badge positioned at top-right corner */}
        <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
          SALE
        </span>
      </div>

      {/* CONTENT SECTION */}
      <div className="p-6">
        {/* Product title */}
        <h5 className="text-2xl font-bold text-gray-800 mb-2">
          {product.title}
        </h5>

        {/* Product description */}
        <p className="text-gray-600 text-sm mb-4">{product.description}</p>

        {/* PRICE SECTION */}
        <div className="flex items-center gap-3 mb-4">
          {/* Product price */}
          <span className="text-3xl font-bold text-gray-900">
            ${product.price}
          </span>
          {/* Discount percentage */}
          <span className="text-lg text-gray-400">
            {product.discountPercentage} %OFF
          </span>
        </div>

        {/* RATING SECTION */}
        <div className="flex items-center gap-2 mb-5">
          {/* Product rating */}
          <div className="text-yellow-400 text-lg">★{product.rating}</div>
          {/* Stock availability */}
          <span className="text-gray-600 text-sm">{product.stock}</span>
        </div>

        {/* ADD TO CART BUTTON */}
        <button
          onClick={() => console.log(product.title)} // Logs product title on click (placeholder for real functionality)
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer"
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard; // Export ProductCard as default
