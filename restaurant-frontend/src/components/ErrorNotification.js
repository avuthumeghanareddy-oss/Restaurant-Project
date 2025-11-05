import React, { useState, useEffect } from 'react';

let showErrorFunction = null;

export const showError = (message) => {
  if (showErrorFunction) {
    showErrorFunction(message);
  }
};

const ErrorNotification = () => {
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    showErrorFunction = (message) => {
      setError(message);
      setVisible(true);
      setTimeout(() => {
        setVisible(false);
      }, 5000);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-4 right-4 z-50 bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg max-w-sm">
      <div className="flex justify-between items-center">
        <span>{error}</span>
        <button 
          onClick={() => setVisible(false)}
          className="ml-4 text-white hover:text-gray-200"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorNotification;