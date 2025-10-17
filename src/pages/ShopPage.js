import React, { useState } from 'react'
import ProductCard from '../components/ProductCard'

const ShopPage = ({ onProductSelect, onNavigate }) => {
  const [filter, setFilter] = useState('all')

  const filteredProducts = products.filter(product => 
    filter === 'all' || product.category === filter
  )

  return (
    <div style={styles.container}>
      <div className="container">
        <div style={styles.header}>
          <h1 style={styles.title}>Our Collection</h1>
          <p style={styles.subtitle}>Discover the perfect glasses for every occasion</p>
        </div>

        {/* Filter Section */}
        <div style={styles.filters}>
          <button 
            style={{...styles.filterButton, ...(filter === 'all' && styles.activeFilter)}}
            onClick={() => setFilter('all')}
          >
            All Glasses
          </button>
          <button 
            style={{...styles.filterButton, ...(filter === 'sunglasses' && styles.activeFilter)}}
            onClick={() => setFilter('sunglasses')}
          >
            🕶️ Sunglasses
          </button>
          <button 
            style={{...styles.filterButton, ...(filter === 'eyeglasses' && styles.activeFilter)}}
            onClick={() => setFilter('eyeglasses')}
          >
            👓 Eyeglasses
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-3" style={styles.productsGrid}>
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              onProductSelect={onProductSelect}
              onAddToCart={(product) => {
                onProductSelect(product)
                onNavigate('product')
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const products = [
  {
    id: 1,
    name: "Classic Aviator Sunglasses",
    description: "Timeless aviator style with UV400 protection and polarized lenses.",
    price: 129.99,
    originalPrice: 159.99,
    category: "sunglasses",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Vintage Round Eyeglasses",
    description: "Classic round frames with blue light filtering technology.",
    price: 149.99,
    category: "eyeglasses",
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Designer Square Frames",
    description: "Modern square frames with anti-reflective coating.",
    price: 179.99,
    category: "eyeglasses",
    image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Sport Wraparound Sunglasses",
    description: "Durable wraparound design perfect for active lifestyles.",
    price: 99.99,
    originalPrice: 129.99,
    category: "sunglasses",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    name: "Cat Eye Glasses",
    description: "Elegant cat eye frames with spring hinges for comfort.",
    price: 139.99,
    category: "eyeglasses",
    image: "https://images.unsplash.com/photo-1581000564907-50d0d50f1239?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "Pilot Classic Gold",
    description: "Gold-plated aviator sunglasses with gradient lenses.",
    price: 199.99,
    category: "sunglasses",
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 7,
    name: "Minimalist Titanium Frames",
    description: "Lightweight titanium frames with memory flex technology.",
    price: 229.99,
    category: "eyeglasses",
    image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 8,
    name: "Oversized Fashion Sunglasses",
    description: "Bold oversized frames with UV protection.",
    price: 89.99,
    category: "sunglasses",
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  // Additional 5 glasses with proper images
  {
    id: 9,
    name: "Browline Glasses",
    description: "Vintage-inspired browline frames with modern comfort.",
    price: 159.99,
    category: "eyeglasses",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 10,
    name: "Mirrored Sports Sunglasses",
    description: "High-performance sports sunglasses with mirrored coating.",
    price: 119.99,
    originalPrice: 149.99,
    category: "sunglasses",
    image: "https://images.unsplash.com/photo-1576883600108-8f61c4c34169?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 11,
    name: "Geometric Hexagon Frames",
    description: "Modern hexagonal frames with unique geometric design.",
    price: 169.99,
    category: "eyeglasses",
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 12,
    name: "Wayfarer Classic",
    description: "Iconic wayfarer design with timeless appeal.",
    price: 139.99,
    category: "sunglasses",
    image: "https://images.unsplash.com/photo-1545471977-94cac22e71ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 13,
    name: "Rimless Elegance",
    description: "Ultra-light rimless frames for minimalist style.",
    price: 199.99,
    category: "eyeglasses",
    image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  }
]

const styles = {
  container: {
    padding: '2rem 0',
    minHeight: '80vh',
    width: '100%',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
    width: '100%',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: 'var(--text-primary)',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: 'var(--text-secondary)',
  },
  filters: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '3rem',
    flexWrap: 'wrap',
    width: '100%',
  },
  filterButton: {
    background: 'var(--card-bg)',
    border: '2px solid #667eea',
    color: '#667eea',
    padding: '12px 24px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    fontWeight: '500',
  },
  activeFilter: {
    background: '#667eea',
    color: 'white',
  },
  productsGrid: {
    width: '100%',
    margin: '0 auto',
  },
}

export default ShopPage