import React, { useState, useRef, useEffect } from 'react';

const Navbar = ({ currentPage, onNavigate, cartItemsCount, theme, onThemeToggle }) => {
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsThemeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getThemeIcon = () => {
    switch (theme) {
      case 'light': return '☀️';
      case 'dark': return '🌙';
      case 'auto': return '💻';
      default: return '💻';
    }
  };

  const handleThemeSelect = (selectedTheme) => {
    onThemeToggle(selectedTheme);
    setIsThemeDropdownOpen(false);
  };

  return (
    <nav style={styles.navbar}>
      <div className="container">
        <div style={styles.navContent}>
          <div style={styles.logo} onClick={() => onNavigate('home')}>
            👓 VisionCraft
          </div>
          
          <div style={styles.navLinks}>
            <button 
              style={{...styles.navLink, ...(currentPage === 'home' && styles.activeLink)}}
              onClick={() => onNavigate('home')}
            >
              Home
            </button>
            <button 
              style={{...styles.navLink, ...(currentPage === 'shop' && styles.activeLink)}}
              onClick={() => onNavigate('shop')}
            >
              Shop
            </button>
            <button 
              style={{...styles.navLink, ...(currentPage === 'auth' && styles.activeLink)}}
              onClick={() => onNavigate('auth')}
            >
              Account
            </button>
            
            <div style={styles.themeDropdown} ref={dropdownRef}>
              <button 
                style={styles.themeButton}
                onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
              >
                {getThemeIcon()} Theme ▼
              </button>
              {isThemeDropdownOpen && (
                <div style={styles.dropdownMenu}>
                  <button 
                    style={styles.dropdownItem}
                    onClick={() => handleThemeSelect('auto')}
                  >
                    💻 System Theme
                  </button>
                  <button 
                    style={styles.dropdownItem}
                    onClick={() => handleThemeSelect('light')}
                  >
                    ☀️ Light Mode
                  </button>
                  <button 
                    style={styles.dropdownItem}
                    onClick={() => handleThemeSelect('dark')}
                  >
                    🌙 Dark Mode
                  </button>
                </div>
              )}
            </div>
            
            <button 
              style={styles.cartButton}
              onClick={() => onNavigate('cart')}
            >
              🛒 Cart {cartItemsCount > 0 && `(${cartItemsCount})`}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    background: 'var(--navbar-bg)',
    padding: '1rem 0',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  navContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: 'var(--text-primary)',
    cursor: 'pointer',
  },
  navLinks: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  navLink: {
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    cursor: 'pointer',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    transition: 'all 0.3s ease',
  },
  activeLink: {
    background: 'var(--active-link-bg)',
    color: 'var(--active-link-color)',
  },
  themeDropdown: {
    position: 'relative',
  },
  themeButton: {
    background: 'var(--theme-button-bg)',
    border: 'none',
    color: 'var(--text-primary)',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  dropdownMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    background: 'var(--card-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    boxShadow: 'var(--card-hover-shadow)',
    padding: '0.5rem',
    zIndex: 1002,
    marginTop: '0.5rem',
    minWidth: '180px',
  },
  dropdownItem: {
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    padding: '0.75rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    width: '100%',
    textAlign: 'left',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  cartButton: {
    background: 'var(--cart-button-bg)',
    border: 'none',
    color: 'var(--text-primary)',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default Navbar;