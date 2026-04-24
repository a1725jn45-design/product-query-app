import React, { useState } from 'react';

export default function ProductDetailPage({ product, onBack, onSave }) {
  const [currentPrice, setCurrentPrice] = useState(Math.round(product.currentPrice));
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();

    if (!currentPrice || currentPrice <= 0) {
      setSaveMessage('現售價必須大於 0');
      return;
    }

    setIsSaving(true);
    setSaveMessage('');

    try {
      // 模擬 API 延遲
      await new Promise(resolve => setTimeout(resolve, 500));

      // 更新商品資訊
      const updatedProduct = {
        ...product,
        currentPrice: Math.round(parseFloat(currentPrice) || 0),
      };

      onSave(updatedProduct);
      setSaveMessage('✓ 修改已保存');

      // 2 秒後清除訊息
      setTimeout(() => setSaveMessage(''), 2000);
    } catch (err) {
      setSaveMessage('保存失敗，請重試');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* 標題欄 */}
      <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-border px-6 py-4 flex items-center gap-4 shadow-sm">
        <button
          onClick={onBack}
          className="text-2xl text-primary hover:text-blue-700 transition-colors font-bold"
        >
          ←
        </button>
        <h1 className="text-2xl font-bold text-gray-900">商品詳情</h1>
      </div>

      {/* 商品資訊 */}
      <div className="px-6 py-6 max-w-2xl mx-auto">
        {/* 貨號 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            貨號
          </label>
          <div className="px-4 py-3 bg-surface rounded-lg text-gray-900 font-medium">
            {product.sku}
          </div>
        </div>

        {/* 商品名稱 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            商品名稱
          </label>
          <div className="px-4 py-3 bg-surface rounded-lg text-gray-900 font-medium">
            {product.name}
          </div>
        </div>

        {/* 型號 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            型號
          </label>
          <div className="px-4 py-3 bg-surface rounded-lg text-gray-900 font-medium">
            {product.model}
          </div>
        </div>

        {/* 現售價 (可編輯) */}
        <form onSubmit={handleSave} className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            現售價
          </label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-3 text-gray-600">$</span>
              <input
                type="number"
                value={currentPrice}
                onChange={(e) => setCurrentPrice(Math.round(parseFloat(e.target.value) || 0))}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                step="1"
                min="0"
              />
            </div>
            <button
              type="button"
              onClick={() => setCurrentPrice(product.currentPrice)}
              className="px-4 py-3 bg-surface hover:bg-gray-100 text-gray-900 font-medium rounded-lg transition-colors border border-border"
            >
              重置
            </button>
          </div>
        </form>

        {/* 最終價 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            最終價
          </label>
          <div className="px-4 py-3 bg-surface rounded-lg text-gray-900 font-medium">
            ${product.finalPrice}
          </div>
        </div>

        {/* 差額 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            差額
          </label>
          <div className="px-4 py-3 bg-blue-50 rounded-lg text-blue-700 font-bold text-lg border border-blue-200">
            ${Math.round(currentPrice - product.finalPrice)}
          </div>
        </div>

        {/* 獎金 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            獎金
          </label>
          <div className="px-4 py-3 bg-surface rounded-lg text-gray-900 font-medium">
            ${product.bonus}
          </div>
        </div>

        {/* 活動開始時間 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            活動開始時間
          </label>
          <div className="px-4 py-3 bg-surface rounded-lg text-gray-900 font-medium">
            {product.activityStartTime}
          </div>
        </div>

        {/* 活動結束時間 */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            活動結束時間
          </label>
          <div className="px-4 py-3 bg-surface rounded-lg text-gray-900 font-medium">
            {product.activityEndTime}
          </div>
        </div>

        {/* 保存按鈕 */}
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed mb-4 active:scale-95"
        >
          {isSaving ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              保存中...
            </span>
          ) : (
            '保存修改'
          )}
        </button>

        {/* 保存訊息 */}
        {saveMessage && (
          <div className={`text-center py-3 px-4 rounded-lg font-medium transition-all ${
            saveMessage.includes('✓') 
              ? 'bg-green-50 text-green-700 border border-green-200' 
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}
          style={{
            animation: 'slideDown 0.3s ease-out'
          }}>
            {saveMessage}
          </div>
        )}

        <style>{`
          @keyframes slideDown {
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
      </div>
    </div>
  );
}

// 添加 CSS 動畫支援
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
}
