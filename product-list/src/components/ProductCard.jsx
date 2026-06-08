import React from 'react';

const ProductCard = ({ product }) => {
  
  const handleAddToCart = () => {

    console.log(`Added to cart: ${product.name}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between border border-gray-100">
      <div>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover bg-gray-50"
        />
        <div className="p-4">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
            {product.category}
          </span>
          <h3 className="text-lg font-bold text-gray-800 mt-1 line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center mt-2">
            <span className="text-yellow-500 font-bold mr-1">★</span>
            <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4 pt-0">
        <div className="flex justify-between items-center mt-2">
          <span className="text-xl font-extrabold text-gray-900">${product.price}</span>
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;