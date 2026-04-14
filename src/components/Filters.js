import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCategory, setPriceRange, setSearchQuery, setSortBy, resetFilters } from '../redux/filtersSlice';

const Filters = () => {
  const dispatch = useDispatch();
  const { category, priceRange, searchQuery, sortBy } = useSelector((state) => state.filters);

  return (
    <div className="filters" role="region" aria-label="Product filters">
      <h2>Filters</h2>

      <div className="filter-group">
        <label htmlFor="search-input">Search:</label>
        <input
          id="search-input"
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          className="search-input"
          aria-label="Search products"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category-select">Category:</label>
        <select
          id="category-select"
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
          className="filter-select"
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="home">Home</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="price-select">Price Range:</label>
        <select
          id="price-select"
          value={priceRange}
          onChange={(e) => dispatch(setPriceRange(e.target.value))}
          className="filter-select"
          aria-label="Filter by price range"
        >
          <option value="all">All Prices</option>
          <option value="0-50">Under $50</option>
          <option value="50-100">$50 - $100</option>
          <option value="100-200">$100 - $200</option>
          <option value="200+">$200+</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-select">Sort By:</label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          className="filter-select"
          aria-label="Sort products"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      <button
        className="reset-filters-btn"
        onClick={() => dispatch(resetFilters())}
        aria-label="Reset all filters to default"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default React.memo(Filters);
