import React, { useState } from 'react'

const AuthPage = ({ onNavigate, showMessage }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!isLogin && formData.password !== formData.confirmPassword) {
      showMessage('Passwords do not match!', 'error')
      return
    }

    if (isLogin) {
      showMessage('Successfully signed in!', 'success')
      onNavigate('home')
    } else {
      showMessage('Account created successfully!', 'success')
      setIsLogin(true)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div style={styles.container}>
      <div className="container">
        <div style={styles.authCard}>
          <div style={styles.authHeader}>
            <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p>{isLogin ? 'Sign in to your account' : 'Join VisionCraft today'}</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            {!isLogin && (
              <div style={styles.nameFields}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={styles.input}
                  required={!isLogin}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={styles.input}
                  required={!isLogin}
                />
              </div>
            )}
            
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
            
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />
            
            {!isLogin && (
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                style={styles.input}
                required={!isLogin}
              />
            )}

            <button type="submit" style={styles.submitButton}>
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div style={styles.switchAuth}>
            <p>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                style={styles.switchButton}
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>

          <div style={styles.features}>
            <h3>Join VisionCraft and enjoy:</h3>
            <div style={styles.featureList}>
              <div style={styles.featureItem}>🚀 Fast checkout</div>
              <div style={styles.featureItem}>📦 Order tracking</div>
              <div style={styles.featureItem}>💎 Exclusive deals</div>
              <div style={styles.featureItem}>❤️ Wishlist saves</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: '2rem 0',
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
  },
  authCard: {
    maxWidth: '500px',
    margin: '0 auto',
    background: 'white',
    padding: '3rem',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  authHeader: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  nameFields: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  input: {
    padding: '15px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    fontSize: '1rem',
    transition: 'border 0.3s ease',
  },
  submitButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  },
  switchAuth: {
    textAlign: 'center',
    margin: '2rem 0',
    padding: '1rem',
    borderTop: '1px solid #e9ecef',
  },
  switchButton: {
    background: 'none',
    border: 'none',
    color: '#667eea',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  features: {
    textAlign: 'center',
    marginTop: '2rem',
    padding: '2rem',
    background: '#f8f9fa',
    borderRadius: '8px',
  },
  featureList: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
    marginTop: '1rem',
  },
  featureItem: {
    padding: '0.5rem',
    background: 'white',
    borderRadius: '6px',
    fontSize: '0.9rem',
  },
}

export default AuthPage