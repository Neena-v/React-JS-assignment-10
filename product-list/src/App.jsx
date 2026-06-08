import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';
import { productsData } from './data/products';

function App() {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const categories = useMemo(() => {
    return [...new Set(productsData.map((p) => p.category))];
  }, []);

  const processedProducts = useMemo(() => {
    let result = [...productsData];

    if (search.trim() !== '') {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== 'All') {
      result = result.filter((product) => product.category === category);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-6">
          <h2 className="text-3xl font-extrabold text-gray-900">Explore Our Products</h2>
          <p className="text-gray-500 text-sm mt-1">Find the best items tailored just for you.</p>
        </header>

        <FilterBar 
          search={search} 
          setSearch={setSearch}
          category={category} 
          setCategory={setCategory}
          sortBy={sortBy} 
          setSortBy={setSortBy}
          categories={categories}
        />
        
        <ProductList products={processedProducts} />
      </main>
    </div>
  );
}

export default App;
