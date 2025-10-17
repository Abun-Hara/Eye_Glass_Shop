import React from 'react'

const HomePage = ({ onNavigate }) => {
  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container">
          <div style={styles.heroContent}>
            <div style={styles.heroText}>
              <h1 style={styles.heroTitle}>
                See the World in Style
              </h1>
              <p style={styles.heroSubtitle}>
                Discover our premium collection of eyewear designed for comfort, style, and clarity. 
                Find your perfect pair today.
              </p>
              <button 
                style={styles.heroButton}
                onClick={() => onNavigate('shop')}
              >
                Shop Now
              </button>
            </div>
            <div style={styles.heroImage}>
              <img 
                src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Premium Eyewear"
                style={styles.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Why Choose VisionCraft?</h2>
          <div className="grid grid-3">
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🔬</div>
              <h3>Premium Lenses</h3>
              <p>Advanced lens technology with UV protection and anti-glare coating</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>⚡</div>
              <h3>Fast Delivery</h3>
              <p>Free shipping on orders over $50. Get your glasses in 2-3 business days</p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>👍</div>
              <h3>30-Day Trial</h3>
              <p>Not satisfied? Return within 30 days for a full refund</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products Preview */}
      <section style={styles.productsPreview}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Featured Collection</h2>
          <div className="grid grid-3">
            {featuredProducts.map(product => (
              <div key={product.id} style={styles.productPreview}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={styles.previewImage}
                />
                <h4 style={styles.productName}>{product.name}</h4>
                <p style={styles.productPrice}>${product.price}</p>
              </div>
            ))}
          </div>
          <div style={styles.centered}>
            <button 
              className="btn btn-primary"
              onClick={() => onNavigate('shop')}
            >
              View All Products
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

const featuredProducts = [
  {
    id: 1,
    name: "Classic Aviator",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Modern Round",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Designer Square",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  }
]

const styles = {
  container: {
    width: '100%',
  },
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '4rem 0',
    display: 'flex',
    alignItems: 'center',
    minHeight: '80vh',
    width: '100%',
  },
  heroContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center',
    width: '100%',
  },
  heroText: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    lineHeight: '1.2',
  },
  heroSubtitle: {
    fontSize: '1.3rem',
    marginBottom: '2.5rem',
    opacity: 0.9,
    lineHeight: '1.6',
  },
  heroButton: {
    background: 'white',
    color: '#667eea',
    border: 'none',
    padding: '18px 36px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.3s ease',
    alignSelf: 'flex-start',
  },
  heroImage: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    maxWidth: '100%',
    borderRadius: '12px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
  },
  features: {
    padding: '6rem 0',
    background: 'var(--bg-secondary)',
    width: '100%',
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: '2.8rem',
    marginBottom: '4rem',
    color: 'var(--text-primary)',
  },
  featureCard: {
    textAlign: 'center',
    padding: '2.5rem 2rem',
    background: 'var(--card-bg)',
    borderRadius: '12px',
    boxShadow: 'var(--card-shadow)',
    transition: 'transform 0.3s ease',
  },
  featureIcon: {
    fontSize: '3.5rem',
    marginBottom: '1.5rem',
  },
  productsPreview: {
    padding: '6rem 0',
    width: '100%',
  },
  productPreview: {
    textAlign: 'center',
    padding: '1.5rem',
    background: 'var(--card-bg)',
    borderRadius: '12px',
    boxShadow: 'var(--card-shadow)',
    transition: 'transform 0.3s ease',
  },
  previewImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '1.5rem',
  },
  productName: {
    fontSize: '1.3rem',
    marginBottom: '0.5rem',
    color: 'var(--text-primary)',
  },
  productPrice: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  centered: {
    textAlign: 'center',
    marginTop: '3rem',
  },
}

export default HomePage