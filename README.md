# E-Commerce Shopping Platform

A production-ready React-based e-commerce platform with Redux for state management of cart and filters.

## Features

- **Product Browsing**: View and browse through a catalog of products
- **Advanced Filtering**: Filter products by category, price range, and search query
- **Sorting**: Sort products by price (low/high) and rating
- **Shopping Cart**: Add items to cart, adjust quantities, remove items, and view total
- **Persistent Cart**: Cart data persists across browser sessions using localStorage
- **Responsive Design**: Fully responsive layout that works on all screen sizes
- **Error Handling**: Comprehensive error boundary for graceful error recovery
- **Accessibility**: ARIA labels and keyboard navigation support
- **SEO Optimized**: Meta tags for search engine optimization
- **404 Page**: Custom not found page for unknown routes

## Production Features

- **Error Boundary**: Catches JavaScript errors and displays user-friendly error messages
- **PropTypes**: Type checking for component props
- **Performance Optimizations**: React.memo and useMemo for efficient re-rendering
- **Environment Configuration**: Support for environment-specific settings
- **SEO Meta Tags**: Open Graph and Twitter Card meta tags for social sharing
- **Accessibility**: Full ARIA labels and semantic HTML
- **LocalStorage Persistence**: Cart data persists across sessions
- **Custom 404 Page**: Handles unknown routes gracefully

## Tech Stack

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **React Scripts** - Build tool
- **PropTypes** - Runtime type checking

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

3. Build for production:
```bash
npm run build
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
REACT_APP_API_URL=https://api.estore.com
REACT_APP_APP_NAME=E-Store
REACT_APP_VERSION=1.0.0
REACT_APP_ENABLE_ANALYTICS=true
REACT_APP_ENABLE_ERROR_REPORTING=true
REACT_APP_ENV=production
```

## Project Structure

```
src/
├── components/
│   ├── Cart.js          # Shopping cart component
│   ├── ErrorBoundary.js # Error boundary component
│   ├── Filters.js       # Filter controls component
│   ├── Navbar.js        # Navigation bar
│   ├── NotFound.js      # 404 page component
│   ├── ProductCard.js   # Individual product card
│   └── ProductList.js   # Product list with filtering
├── config.js            # Environment configuration
├── data/
│   └── products.js      # Product data
├── redux/
│   ├── cartSlice.js     # Cart state management with localStorage
│   ├── filtersSlice.js  # Filters state management
│   └── store.js         # Redux store configuration
├── App.js               # Main app component
├── App.css              # Global styles
├── index.js             # Entry point
└── index.css            # Base styles
```

## Redux State Management

### Cart Slice
- `addToCart` - Add product to cart (persists to localStorage)
- `removeFromCart` - Remove product from cart (persists to localStorage)
- `updateQuantity` - Update item quantity (persists to localStorage)
- `clearCart` - Clear all items from cart (persists to localStorage)

### Filters Slice
- `setCategory` - Filter by product category
- `setPriceRange` - Filter by price range
- `setSearchQuery` - Search products by name/description
- `setSortBy` - Sort products
- `resetFilters` - Reset all filters to default

## Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run build:prod` - Build for production (alias)
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Usage

1. Browse products on the home page
2. Use the sidebar filters to narrow down products
3. Click "Add to Cart" on any product
4. View cart by clicking "Cart" in the navigation
5. Adjust quantities or remove items in the cart
6. Cart data persists across browser sessions
7. Proceed to checkout (placeholder)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
