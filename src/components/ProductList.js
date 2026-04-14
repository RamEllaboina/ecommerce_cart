import React from 'react';
import { useSelector } from 'react-redux';
import { products } from '../data/products';
import ProductCard from './ProductCard';

const ProductList = () => {
  const { category, priceRange, searchQuery, sortBy } = useSelector((state) => state.filters);

  const filteredProducts = React.useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (category !== 'all') {
      filtered = filtered.filter((product) => product.category === category);
    }

    // Filter by price range
    if (priceRange !== 'all') {
      if (priceRange === '0-50') {
        filtered = filtered.filter((product) => product.price < 50);
      } else if (priceRange === '50-100') {
        filtered = filtered.filter((product) => product.price >= 50 && product.price < 100);
      } else if (priceRange === '100-200') {
        filtered = filtered.filter((product) => product.price >= 100 && product.price < 200);
      } else if (priceRange === '200+') {
        filtered = filtered.filter((product) => product.price >= 200);
      }
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [category, priceRange, searchQuery, sortBy]);

  return (
    <div className="product-list" role="main" aria-label="Product listing">
      <h2>Products ({filteredProducts.length})</h2>
      {filteredProducts.length === 0 ? (
        <p className="no-products" role="status">No products found matching your filters.</p>
      ) : (
        <div className="products-grid" role="list" aria-label="Product grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
