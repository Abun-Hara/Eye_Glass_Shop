import React from 'react';

const CartPage = ({ cart, onUpdateQuantity, onRemoveFromCart, onNavigate }) => {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <div className="container">
          <div style={styles.emptyCart}>
            <div style={styles.emptyIcon}>🛒</div>
            <h2 style={styles.emptyTitle}>Your cart is empty</h2>
            <p style={styles.emptyText}>Discover our amazing collection of glasses and find your perfect pair!</p>
            <button 
              className="btn btn-primary"
              onClick={() => onNavigate('shop')}
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div className="container">
        <h1 style={styles.title}>Shopping Cart</h1>
        
        <div style={styles.cartLayout}>
          <div style={styles.cartItems}>
            {cart.map(item => (
              <div key={`${item.id}-${item.color}`} style={styles.cartItem}>
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={styles.itemImage}
                />
                <div style={styles.itemDetails}>
                  <h3 style={styles.itemName}>{item.name}</h3>
                  {item.color && (
                    <p style={styles.itemColor}>Color: {item.color}</p>
                  )}
                  <p style={styles.itemPrice}>${item.price}</p>
                </div>
                <div style={styles.quantityControls}>
                  <button 
                    style={styles.quantityButton}
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span style={styles.quantity}>{item.quantity}</span>
                  <button 
                    style={styles.quantityButton}
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div style={styles.itemTotal}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button 
                  style={styles.removeButton}
                  onClick={() => onRemoveFromCart(item.id)}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div style={styles.summary}>
            <h3 style={styles.summaryTitle}>Order Summary</h3>
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Subtotal</span>
              <span style={styles.summaryValue}>${subtotal.toFixed(2)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Shipping</span>
              <span style={styles.summaryValue}>
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Tax</span>
              <span style={styles.summaryValue}>${tax.toFixed(2)}</span>
            </div>
            <div style={{...styles.summaryRow, ...styles.total}}>
              <span style={styles.totalLabel}>Total</span>
              <span style={styles.totalValue}>${total.toFixed(2)}</span>
            </div>
            
            {subtotal < 50 && (
              <div style={styles.shippingMessage}>
                Add ${(50 - subtotal).toFixed(2)} more for free shipping!
              </div>
            )}

            <button 
              style={styles.checkoutButton}
              onClick={() => onNavigate('auth')}
            >
              Proceed to Checkout
            </button>
            
            <button 
              style={styles.continueShopping}
              onClick={() => onNavigate('shop')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem 0',
    minHeight: '80vh',
    backgroundColor: 'var(--bg-primary)',
  },
  title: {
    textAlign: 'center',
    marginBottom: '2rem',
    color: 'var(--text-primary)',
    fontSize: '2.5rem',
  },
  cartLayout: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '3rem',
    alignItems: 'start',
  },
  cartItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  cartItem: {
    display: 'grid',
    gridTemplateColumns: '100px 1fr auto auto auto',
    gap: '1rem',
    alignItems: 'center',
    padding: '1.5rem',
    background: 'var(--card-bg)',
    borderRadius: '12px',
    boxShadow: 'var(--card-shadow)',
    border: '1px solid var(--border-color)',
  },
  itemImage: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  itemDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  itemName: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'var(--text-primary)',
    margin: 0,
  },
  itemColor: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    margin: 0,
  },
  itemPrice: {
    color: '#667eea',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    margin: 0,
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  quantityButton: {
    width: '35px',
    height: '35px',
    border: '2px solid #667eea',
    background: 'var(--card-bg)',
    color: 'var(--text-primary)',
    borderRadius: '6px',
    fontSize: '1rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    minWidth: '30px',
    textAlign: 'center',
    color: 'var(--text-primary)',
  },
  itemTotal: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: 'var(--text-primary)',
  },
  removeButton: {
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    cursor: 'pointer',
    padding: '0.5rem',
    borderRadius: '6px',
    color: 'var(--text-primary)',
  },
  summary: {
    background: 'var(--card-bg)',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: 'var(--card-hover-shadow)',
    position: 'sticky',
    top: '2rem',
    border: '1px solid var(--border-color)',
  },
  summaryTitle: {
    marginBottom: '1.5rem',
    color: 'var(--text-primary)',
    fontSize: '1.3rem',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    paddingBottom: '0.5rem',
    borderBottom: '1px solid var(--border-color)',
  },
  summaryLabel: {
    color: 'var(--text-secondary)',
  },
  summaryValue: {
    color: 'var(--text-primary)',
    fontWeight: '500',
  },
  total: {
    borderBottom: 'none',
    paddingTop: '1rem',
    borderTop: '2px solid var(--border-color)',
  },
  totalLabel: {
    color: 'var(--text-primary)',
    fontSize: '1.1rem',
    fontWeight: 'bold',
  },
  totalValue: {
    color: '#667eea',
    fontSize: '1.3rem',
    fontWeight: 'bold',
  },
  shippingMessage: {
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    padding: '0.8rem',
    borderRadius: '6px',
    textAlign: 'center',
    margin: '1rem 0',
    fontSize: '0.9rem',
    border: '1px solid var(--border-color)',
  },
  checkoutButton: {
    width: '100%',
    background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '1rem',
  },
  continueShopping: {
    width: '100%',
    background: 'none',
    border: '2px solid #667eea',
    color: '#667eea',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  emptyContainer: {
    padding: '4rem 0',
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'var(--bg-primary)',
  },
  emptyCart: {
    textAlign: 'center',
    maxWidth: '500px',
    margin: '0 auto',
    padding: '3rem',
    background: 'var(--card-bg)',
    borderRadius: '12px',
    boxShadow: 'var(--card-shadow)',
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  emptyTitle: {
    fontSize: '2rem',
    marginBottom: '1rem',
    color: 'var(--text-primary)',
  },
  emptyText: {
    fontSize: '1.1rem',
    marginBottom: '2rem',
    color: 'var(--text-secondary)',
  },
};

export default CartPage;