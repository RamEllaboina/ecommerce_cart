import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);

  const handleQuantityChange = (id, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  return (
    <div className="cart" role="main" aria-label="Shopping cart">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <Link to="/" className="back-to-shopping">← Back to Shopping</Link>
      </div>
      {items.length === 0 ? (
        <p className="empty-cart" role="status">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items" role="list" aria-label="Cart items">
            {items.map((item) => (
              <div key={item.id} className="cart-item" role="listitem">
                <img src={item.image} alt={item.name} className="cart-item-image" loading="lazy" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  <div className="quantity-controls" role="group" aria-label={`Quantity controls for ${item.name}`}>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      -
                    </button>
                    <span aria-label={`Current quantity: ${item.quantity}`}>{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-total">
                  <p aria-label={`Subtotal for ${item.name}: $${(item.price * item.quantity).toFixed(2)}`}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    className="remove-btn"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary" aria-live="polite">
            <h3>Total: ${total.toFixed(2)}</h3>
            <button className="checkout-btn" aria-label="Proceed to checkout">Proceed to Checkout</button>
            <button
              className="clear-cart-btn"
              onClick={() => dispatch(clearCart())}
              aria-label="Clear all items from cart"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default React.memo(Cart);
