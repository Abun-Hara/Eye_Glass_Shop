import React, { useState } from 'react'

const ProductDetail = ({ product, onAddToCart, onNavigate }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || 'black')
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart({...product, color: selectedColor})
    }
  }

  return (
    <div style={styles.container}>
      <div className="container">
        <button 
          style={styles.backButton}
          onClick={() => onNavigate('shop')}
        >
          ← Back to Shop
        </button>

        <div style={styles.productDetail}>
          <div style={styles.imageSection}>
            <img 
              src={product.image} 
              alt={product.name}
              style={styles.mainImage}
            />
            <div style={styles.thumbnailContainer}>
              {[product.image, ...(product.additionalImages || [])].map((img, index) => (
                <img 
                  key={index}
                  src={img} 
                  alt={`${product.name} view ${index + 1}`}
                  style={styles.thumbnail}
                />
              ))}
            </div>
          </div>

          <div style={styles.infoSection}>
            <h1 style={styles.productName}>{product.name}</h1>
            <p style={styles.description}>{product.description}</p>
            
            <div style={styles.priceSection}>
              <span style={styles.price}>${product.price}</span>
              {product.originalPrice && (
                <span style={styles.originalPrice}>${product.originalPrice}</span>
              )}
              {product.originalPrice && (
                <span style={styles.discount}>
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              )}
            </div>

            {product.colors && (
              <div style={styles.optionSection}>
                <h3 style={styles.optionTitle}>Color: {selectedColor}</h3>
                <div style={styles.colorOptions}>
                  {product.colors.map(color => (
                    <button
                      key={color}
                      style={{
                        ...styles.colorOption,
                        ...(selectedColor === color && styles.selectedColor),
                        background: color,
                      }}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div style={styles.quantitySection}>
              <h3 style={styles.optionTitle}>Quantity</h3>
              <div style={styles.quantityControls}>
                <button 
                  style={styles.quantityButton}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span style={styles.quantity}>{quantity}</span>
                <button 
                  style={styles.quantityButton}
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div style={styles.actionSection}>
              <button 
                style={styles.addToCartButton}
                onClick={handleAddToCart}
                className="add-to-cart-btn"
              >
                🛒 Add to Cart (${(product.price * quantity).toFixed(2)})
              </button>
              <button 
                style={styles.buyNowButton}
                onClick={() => {
                  handleAddToCart()
                  onNavigate('cart')
                }}
              >
                ⚡ Buy Now
              </button>
            </div>

            <div style={styles.features}>
              <h3 style={styles.featuresTitle}>Features</h3>
              <ul style={styles.featureList}>
                <li style={styles.featureItem}>✅ UV400 Protection</li>
                <li style={styles.featureItem}>✅ Polarized Lenses</li>
                <li style={styles.featureItem}>✅ Scratch Resistant</li>
                <li style={styles.featureItem}>✅ 30-Day Return Policy</li>
                <li style={styles.featureItem}>✅ Free Shipping over $50</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .add-to-cart-btn {
          color: white !important;
        }
      `}</style>
    </div>
  )
}

const styles = {
  container: {
    padding: '2rem 0',
    minHeight: '80vh',
    backgroundColor: 'var(--bg-primary)',
  },
  backButton: {
    background: 'none',
    border: 'none',
    color: '#667eea',
    fontSize: '1rem',
    cursor: 'pointer',
    marginBottom: '2rem',
    padding: '0.5rem 0',
  },
  productDetail: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem',
    alignItems: 'start',
  },
  imageSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  mainImage: {
    width: '100%',
    borderRadius: '12px',
    boxShadow: 'var(--card-shadow)',
  },
  thumbnailContainer: {
    display: 'flex',
    gap: '1rem',
    overflowX: 'auto',
  },
  thumbnail: {
    width: '80px',
    height: '80px',
    borderRadius: '8px',
    objectFit: 'cover',
    cursor: 'pointer',
    border: '2px solid transparent',
    transition: 'border 0.3s ease',
  },
  infoSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  productName: {
    fontSize: '2.5rem',
    color: 'var(--text-primary)',
    marginBottom: '0.5rem',
  },
  description: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  priceSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  price: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  originalPrice: {
    fontSize: '1.5rem',
    color: 'var(--text-muted)',
    textDecoration: 'line-through',
  },
  discount: {
    background: '#28a745',
    color: 'white',
    padding: '0.3rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
  },
  optionSection: {
    padding: '1.5rem',
    background: 'var(--card-bg)',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  optionTitle: {
    color: 'var(--text-primary)',
    marginBottom: '0.5rem',
  },
  colorOptions: {
    display: 'flex',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  colorOption: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '3px solid transparent',
    cursor: 'pointer',
  },
  selectedColor: {
    borderColor: '#667eea',
  },
  quantitySection: {
    padding: '1.5rem',
    background: 'var(--card-bg)',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  quantityButton: {
    width: '40px',
    height: '40px',
    border: '2px solid #667eea',
    background: 'var(--card-bg)',
    color: 'var(--text-primary)',
    borderRadius: '6px',
    fontSize: '1.2rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    minWidth: '40px',
    textAlign: 'center',
    color: 'var(--text-primary)',
  },
  actionSection: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  addToCartButton: {
    flex: 1,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '15px 30px',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  },
  buyNowButton: {
    flex: 1,
    background: '#28a745',
    color: 'white',
    border: 'none',
    padding: '15px 30px',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  },
  features: {
    padding: '1.5rem',
    background: 'var(--card-bg)',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  featuresTitle: {
    color: 'var(--text-primary)',
    marginBottom: '1rem',
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
  },
  featureItem: {
    color: 'var(--text-primary)',
    padding: '0.5rem 0',
    fontSize: '1rem',
  },
}

export default ProductDetail