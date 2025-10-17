import React from 'react';

const MessageToast = ({ message }) => {
  if (!message.text) return null;

  const getBackgroundColor = () => {
    switch (message.type) {
      case 'success': return '#28a745';
      case 'warning': return '#ffc107';
      case 'error': return '#dc3545';
      default: return '#007bff';
    }
  };

  return (
    <div style={{
      ...styles.toast,
      backgroundColor: getBackgroundColor(),
    }}>
      {message.text}
    </div>
  );
};

const styles = {
  toast: {
    position: 'fixed',
    top: '20px',
    right: '20px',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '6px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 10000,
    animation: 'slideIn 0.3s ease',
  },
};

export default MessageToast;