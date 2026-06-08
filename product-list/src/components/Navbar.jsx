import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">SwiftShop</h1>
        <div className="space-x-6 hidden sm:flex">
          <a href="#" className="hover:text-blue-200 transition">Home</a>
          <a href="#" className="hover:text-blue-200 transition font-semibold">Products</a>
          <a href="#" className="hover:text-blue-200 transition">About</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;