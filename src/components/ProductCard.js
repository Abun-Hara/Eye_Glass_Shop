import React from 'react';

const ProductCard = ({ product, onProductSelect, onAddToCart }) => {
  return (
    <div style={styles.card} className="product-card">
      <div style={styles.imageContainer} className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          style={styles.image}
          className="product-image"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x200/667eea/ffffff?text=${encodeURIComponent(product.name)}`;
          }}
        />
        <div style={styles.overlay} className="product-overlay">
          <button 
            style={styles.viewButton}
            onClick={() => onProductSelect(product)}
          >
            👁️ View Details
          </button>
        </div>
      </div>
      <div style={styles.content}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.description}>{product.description}</p>
        <div style={styles.priceSection}>
          <span style={styles.price}>${product.price}</span>
          {product.originalPrice && (
            <span style={styles.originalPrice}>${product.originalPrice}</span>
          )}
        </div>
        <button 
          style={styles.addToCartButton}
          onClick={() => onAddToCart(product)}
          className="add-to-cart-btn"
        >
          🛒 Add to Cart
        </button>
      </div>
      <style>{`
        .product-card:hover .product-image {
          transform: scale(1.1);
        }
        .product-card:hover .product-overlay {
          opacity: 1;
        }
        .add-to-cart-btn {
          color: white !important;
        }
      `}</style>
    </div>
  );
};

const styles = {
  card: {
    background: 'var(--card-bg)',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: 'var(--card-shadow)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid var(--border-color)',
  },
  imageContainer: {
    position: 'relative',
    overflow: 'hidden',
    height: '200px',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  viewButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  content: {
    padding: '1.5rem',
  },
  name: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    color: 'var(--text-primary)',
  },
  description: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    marginBottom: '1rem',
    lineHeight: '1.4',
  },
  priceSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  price: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  originalPrice: {
    fontSize: '1rem',
    color: 'var(--text-muted)',
    textDecoration: 'line-through',
  },
  addToCartButton: {
    width: '100%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    transition: 'transform 0.2s ease',
  },
};

export default ProductCard;