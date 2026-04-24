import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import DatabasePage from './pages/DatabasePage';
import { initializeDatabase } from './mockData';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [error, setError] = useState('');

  // 初始化資料庫
  useEffect(() => {
    initializeDatabase();
  }, []);

  const handleProductFound = (product) => {
    setSelectedProduct(product);
    setCurrentPage('detail');
    setError('');
  };

  const handleBack = () => {
    setCurrentPage('home');
    setSelectedProduct(null);
    setError('');
  };

  const handleSave = (updatedProduct) => {
    setSelectedProduct(updatedProduct);
    console.log('商品已更新:', updatedProduct);
  };

  const handleError = (errorMsg) => {
    setError(errorMsg);
  };

  const handleGoToDatabase = () => {
    setCurrentPage('database');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 全局錯誤訊息 */}
      {error && currentPage === 'home' && (
        <div className="fixed top-0 left-0 right-0 bg-red-50 border-b border-red-200 px-6 py-4 z-50">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* 頁面內容 */}
      {currentPage === 'home' ? (
        <HomePage 
          onProductFound={handleProductFound}
          onError={handleError}
          onGoToDatabase={handleGoToDatabase}
        />
      ) : currentPage === 'database' ? (
        <DatabasePage
          onBack={() => setCurrentPage('home')}
        />
      ) : (
        <ProductDetailPage
          product={selectedProduct}
          onBack={handleBack}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default App;
