import React, { useState, useEffect } from 'react';
import { searchProduct } from '../mockData';

export default function HomePage({ onProductFound, onError, onGoToDatabase }) {
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [error, setError] = useState('');

  // 載入搜尋歷史
  useEffect(() => {
    const history = localStorage.getItem('searchHistory');
    if (history) {
      setSearchHistory(JSON.parse(history));
    }
  }, []);

  // 保存搜尋歷史
  const saveSearchHistory = (sku) => {
    const newHistory = [
      { sku, timestamp: Date.now() },
      ...searchHistory.filter(h => h.sku !== sku),
    ].slice(0, 10);

    setSearchHistory(newHistory);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
  };

  // 搜尋商品
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      setError('請輸入貨號');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // 模擬 API 延遲
      await new Promise(resolve => setTimeout(resolve, 500));

      const result = searchProduct(inputValue);

      if (result) {
        onProductFound(result);
        saveSearchHistory(inputValue);
        setInputValue('');
      } else {
        setError(`找不到貨號 "${inputValue}" 的商品`);
        onError(`找不到貨號 "${inputValue}" 的商品`);
      }
    } catch (err) {
      setError('搜尋失敗，請重試');
      onError('搜尋失敗，請重試');
    } finally {
      setLoading(false);
    }
  };

  // 點擊歷史項目
  const handleHistoryClick = async (sku) => {
    setInputValue(sku);
    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const result = searchProduct(sku);

      if (result) {
        onProductFound(result);
        setInputValue('');
      } else {
        setError(`找不到貨號 "${sku}" 的商品`);
        onError(`找不到貨號 "${sku}" 的商品`);
      }
    } finally {
      setLoading(false);
    }
  };

  // 清除歷史
  const handleClearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* 標題區域 */}
      <div className="px-6 pt-12 pb-6 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-3">商品查詢</h1>
        <p className="text-lg text-gray-600">輸入貨號快速查詢商品資訊</p>
      </div>

      {/* 操作按鈕 */}
      <div className="px-6 py-2 max-w-2xl mx-auto flex justify-end">
        <button
          onClick={onGoToDatabase}
          className="text-sm text-primary hover:text-blue-700 font-semibold transition-colors"
        >
          📊 資料庫管理
        </button>
      </div>

      {/* 搜尋框區域 */}
      <form onSubmit={handleSearch} className="px-6 py-4 max-w-2xl mx-auto">
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            貨號
          </label>
          <input
            type="text"
            placeholder="例如: SKU-001"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setError('');
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          {error && (
            <p className="text-sm text-red-600 mt-2">{error}</p>
          )}
        </div>

        {/* 搜尋按鈕 */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed active:scale-95"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              搜尋中...
            </span>
          ) : (
            '搜尋'
          )}
        </button>
      </form>

      {/* 最近查詢區域 */}
      {searchHistory.length > 0 && (
        <div className="px-6 py-6 max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">最近查詢</h2>
            <button
              onClick={handleClearHistory}
              className="text-sm text-primary hover:text-blue-700 transition-colors font-medium"
            >
              清除
            </button>
          </div>

          <div className="space-y-2">
            {searchHistory.map((item, index) => (
              <button
                key={`${item.sku}-${item.timestamp}`}
                onClick={() => handleHistoryClick(item.sku)}
                className="w-full text-left px-4 py-3 bg-white hover:bg-blue-50 rounded-lg text-gray-900 font-medium transition-colors border border-border hover:border-primary"
                style={{
                  animation: `slideIn 0.3s ease-out ${index * 50}ms backwards`
                }}
              >
                <span className="flex items-center justify-between">
                  <span>{item.sku}</span>
                  <span className="text-xs text-gray-400">→</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 空狀態 */}
      {searchHistory.length === 0 && !loading && (
        <div className="flex items-center justify-center px-6 py-16">
          <div className="text-center">
            <div className="text-5xl mb-4">📦</div>
            <p className="text-base text-gray-600">
              還沒有查詢歷史
            </p>
            <p className="text-sm text-gray-500 mt-2">
              輸入貨號開始搜尋
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* 底部提示 */}
      <div className="px-6 py-4 max-w-2xl mx-auto text-center text-xs text-gray-500">
        💡 提示：點擊右上方的「資料庫管理」可管理所有商品
      </div>
    </div>
  );
}
