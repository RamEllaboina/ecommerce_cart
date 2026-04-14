import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { items } = useSelector((state) => state.cart);
  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-brand">
        <Link to="/" className="navbar-brand-link">
          <h1>🛒 E-Store</h1>
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/" className="nav-link">Products</Link>
        <Link to="/cart" className="nav-link cart-link" aria-label={`Shopping cart with ${cartItemCount} items`}>
          Cart ({cartItemCount})
        </Link>
      </div>
    </nav>
  );
};

export default React.memo(Navbar);
