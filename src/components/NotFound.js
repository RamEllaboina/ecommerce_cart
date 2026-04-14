import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found" role="main" aria-label="Page not found">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="not-found-home-btn">
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
