import React, { useState, useEffect } from 'react';
import { getAllProducts, addProduct, updateProduct, deleteProduct, deleteAllProducts, resetToDefault } from '../mockData';
import { exportToCSV, exportToJSON, downloadFile, importProducts, readFileAsText, validateImportedProducts } from '../utils/importExport';

export default function DatabasePage({ onBack }) {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    sku: '',
    name: '',
    model: '',
    currentPrice: '',
    finalPrice: '',
    bonus: '',
    activityStartTime: '',
    activityEndTime: '',
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [showImportPreview, setShowImportPreview] = useState(false);
  const [importPreviewData, setImportPreviewData] = useState(null);
  const [importPreviewErrors, setImportPreviewErrors] = useState([]);
  const [importPreviewWarnings, setImportPreviewWarnings] = useState([]);

  // 載入商品列表
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const allProducts = getAllProducts();
    setProducts(Object.values(allProducts));
  };

  const showMessage = (msg, type = 'success') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), 3000);
  };

  // 編輯商品
  const handleEdit = (product) => {
    setEditingId(product.sku);
    setEditData({ ...product });
  };

  // 保存編輯
  const handleSaveEdit = () => {
    try {
      if (!editData.sku || !editData.name || !editData.model) {
        showMessage('請填寫所有必要欄位', 'error');
        return;
      }

      updateProduct(editData.sku, editData);
      loadProducts();
      setEditingId(null);
      showMessage('✓ 商品已更新');
    } catch (err) {
      showMessage(err.message, 'error');
    }
  };

  // 取消編輯
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  // 刪除商品
  const handleDelete = (sku) => {
    if (window.confirm(`確定要刪除貨號 ${sku} 的商品嗎？`)) {
      try {
        deleteProduct(sku);
        loadProducts();
        showMessage('✓ 商品已刪除');
      } catch (err) {
        showMessage(err.message, 'error');
      }
    }
  };

  // 新增商品
  const handleAddProduct = () => {
    try {
      if (!newProduct.sku || !newProduct.name || !newProduct.model) {
        showMessage('請填寫所有必要欄位', 'error');
        return;
      }

      if (!newProduct.activityStartTime || !newProduct.activityEndTime) {
        showMessage('活動時間不能為空', 'error');
        return;
      }

      if (newProduct.activityStartTime > newProduct.activityEndTime) {
        showMessage('活動結束時間必須晚於開始時間', 'error');
        return;
      }

      const productToAdd = {
        sku: newProduct.sku.toUpperCase(),
        name: newProduct.name,
        model: newProduct.model,
        currentPrice: parseFloat(newProduct.currentPrice) || 0,
        finalPrice: parseFloat(newProduct.finalPrice) || 0,
        bonus: parseFloat(newProduct.bonus) || 0,
        activityStartTime: newProduct.activityStartTime,
        activityEndTime: newProduct.activityEndTime,
      };

      addProduct(productToAdd);
      loadProducts();
      setNewProduct({
        sku: '',
        name: '',
        model: '',
        currentPrice: '',
        finalPrice: '',
        bonus: '',
        activityStartTime: '',
        activityEndTime: '',
      });
      setShowAddForm(false);
      showMessage('✓ 商品已新增');
    } catch (err) {
      showMessage(err.message, 'error');
    }
  };

  // 刪除所有商品
  const handleDeleteAll = () => {
    if (window.confirm('確定要刪除所有商品嗎？此操作無法撤銷！')) {
      try {
        deleteAllProducts();
        loadProducts();
        showMessage('✓ 所有商品已刪除');
      } catch (err) {
        showMessage(err.message, 'error');
      }
    }
  };

  // 重置到預設
  const handleReset = () => {
    if (window.confirm('確定要重置到預設資料嗎？')) {
      try {
        resetToDefault();
        loadProducts();
        showMessage('✓ 已重置到預設資料');
      } catch (err) {
        showMessage(err.message, 'error');
      }
    }
  };

  // 導出為 CSV
  const handleExportCSV = () => {
    try {
      const allProducts = getAllProducts();
      const csvContent = exportToCSV(allProducts);
      const timestamp = new Date().toISOString().slice(0, 10);
      downloadFile(csvContent, `products_${timestamp}.csv`, 'text/csv;charset=utf-8;');
      showMessage('✓ 已導出為 CSV 文件');
    } catch (err) {
      showMessage(err.message, 'error');
    }
  };

  // 導出為 JSON
  const handleExportJSON = () => {
    try {
      const allProducts = getAllProducts();
      const jsonContent = exportToJSON(allProducts);
      const timestamp = new Date().toISOString().slice(0, 10);
      downloadFile(jsonContent, `products_${timestamp}.json`, 'application/json');
      showMessage('✓ 已導出為 JSON 文件');
    } catch (err) {
      showMessage(err.message, 'error');
    }
  };

  // 處理文件導入
  const handleFileImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const fileType = file.name.endsWith('.csv') ? 'csv' : file.name.endsWith('.json') ? 'json' : null;
      if (!fileType) {
        showMessage('只支援 CSV 和 JSON 文件', 'error');
        return;
      }

      const content = await readFileAsText(file);
      const importedProducts = importProducts(content, fileType);
      const { errors, warnings } = validateImportedProducts(importedProducts);

      if (errors.length > 0) {
        setImportPreviewErrors(errors);
        showMessage(`導入驗證失敗：${errors[0]}`, 'error');
        return;
      }

      setImportPreviewData(importedProducts);
      setImportPreviewErrors(errors);
      setImportPreviewWarnings(warnings);
      setShowImportPreview(true);
    } catch (err) {
      showMessage(err.message, 'error');
    }

    // 重置文件輸入
    event.target.value = '';
  };

  // 確認導入
  const handleConfirmImport = () => {
    if (!importPreviewData) return;

    try {
      const allProducts = getAllProducts();
      const mergedProducts = { ...allProducts, ...importPreviewData };
      localStorage.setItem('products_database', JSON.stringify(mergedProducts));
      loadProducts();
      setShowImportPreview(false);
      setImportPreviewData(null);
      showMessage(`✓ 已導入 ${Object.keys(importPreviewData).length} 件商品`);
    } catch (err) {
      showMessage(err.message, 'error');
    }
  };

  // 取消導入
  const handleCancelImport = () => {
    setShowImportPreview(false);
    setImportPreviewData(null);
    setImportPreviewErrors([]);
    setImportPreviewWarnings([]);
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
        <h1 className="text-2xl font-bold text-gray-900">資料庫管理</h1>
      </div>

      {/* 訊息提示 */}
      {message && (
        <div className={`fixed top-20 left-6 right-6 p-4 rounded-lg font-medium z-50 ${
          messageType === 'success'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message}
        </div>
      )}

      {/* 導入預覽對話框 */}
      {showImportPreview && importPreviewData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-auto">
            <div className="p-6 border-b border-border sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-gray-900">導入預覽</h2>
              <p className="text-sm text-gray-600 mt-1">
                將導入 {Object.keys(importPreviewData).length} 件商品
              </p>
            </div>

            {/* 警告訊息 */}
            {importPreviewWarnings.length > 0 && (
              <div className="p-4 bg-yellow-50 border-b border-yellow-200">
                <p className="text-sm font-semibold text-yellow-800 mb-2">⚠️ 警告：</p>
                <ul className="text-sm text-yellow-700 space-y-1">
                  {importPreviewWarnings.map((warning, idx) => (
                    <li key={idx}>• {warning}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* 預覽表格 */}
            <div className="p-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">貨號</th>
                    <th className="px-3 py-2 text-left font-semibold">商品名稱</th>
                    <th className="px-3 py-2 text-left font-semibold">型號</th>
                    <th className="px-3 py-2 text-right font-semibold">現售價</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.values(importPreviewData).slice(0, 5).map((product) => (
                    <tr key={product.sku} className="border-b border-gray-200">
                      <td className="px-3 py-2">{product.sku}</td>
                      <td className="px-3 py-2">{product.name}</td>
                      <td className="px-3 py-2">{product.model}</td>
                      <td className="px-3 py-2 text-right">${product.currentPrice.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {Object.keys(importPreviewData).length > 5 && (
                <p className="text-sm text-gray-600 mt-2">... 還有 {Object.keys(importPreviewData).length - 5} 件商品</p>
              )}
            </div>

            {/* 按鈕 */}
            <div className="p-4 border-t border-border flex gap-3 justify-end bg-gray-50">
              <button
                onClick={handleCancelImport}
                className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleConfirmImport}
                className="px-4 py-2 text-white bg-primary hover:bg-blue-700 rounded-lg font-semibold transition-colors"
              >
                確認導入
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 操作按鈕 */}
      <div className="px-6 py-6 max-w-6xl mx-auto">
        <div className="flex gap-3 mb-6 flex-wrap">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-primary hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            {showAddForm ? '取消新增' : '新增商品'}
          </button>
          <button
            onClick={handleReset}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            重置預設
          </button>
          <button
            onClick={handleDeleteAll}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            刪除全部
          </button>

          {/* 導入/導出按鈕 */}
          <div className="border-l border-gray-300 pl-3 ml-3 flex gap-3">
            <button
              onClick={handleExportCSV}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              📥 導出 CSV
            </button>
            <button
              onClick={handleExportJSON}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              📥 導出 JSON
            </button>
            <label className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors cursor-pointer">
              📤 導入文件
              <input
                type="file"
                accept=".csv,.json"
                onChange={handleFileImport}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* 新增商品表單 */}
        {showAddForm && (
          <div className="bg-white border border-border rounded-lg p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">新增商品</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">貨號 *</label>
                <input
                  type="text"
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                  placeholder="例如: SKU-006"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">商品名稱 *</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="例如: 無線滑鼠"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">型號 *</label>
                <input
                  type="text"
                  value={newProduct.model}
                  onChange={(e) => setNewProduct({ ...newProduct, model: e.target.value })}
                  placeholder="例如: WM-2024"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">現售價</label>
                <input
                  type="number"
                  value={newProduct.currentPrice}
                  onChange={(e) => setNewProduct({ ...newProduct, currentPrice: e.target.value })}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  step="0.01"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">最終價</label>
                <input
                  type="number"
                  value={newProduct.finalPrice}
                  onChange={(e) => setNewProduct({ ...newProduct, finalPrice: e.target.value })}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  step="0.01"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">獎金</label>
                <input
                  type="number"
                  value={newProduct.bonus}
                  onChange={(e) => setNewProduct({ ...newProduct, bonus: e.target.value })}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  step="0.01"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">活動開始時間 *</label>
                <input
                  type="date"
                  value={newProduct.activityStartTime}
                  onChange={(e) => setNewProduct({ ...newProduct, activityStartTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">活動結束時間 *</label>
                <input
                  type="date"
                  value={newProduct.activityEndTime}
                  onChange={(e) => setNewProduct({ ...newProduct, activityEndTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <button
              onClick={handleAddProduct}
              className="mt-4 w-full bg-primary hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              確認新增
            </button>
          </div>
        )}

        {/* 商品表格 */}
        <div className="bg-white border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">貨號</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">商品名稱</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">型號</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">現售價</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">最終價</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">抵用</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">獎金</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">活動開始</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">活動結束</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">操作</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.sku} className="border-b border-border hover:bg-gray-50">
                    {editingId === product.sku ? (
                      <>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={editData.sku}
                            onChange={(e) => setEditData({ ...editData, sku: e.target.value })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={editData.name}
                            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={editData.model}
                            onChange={(e) => setEditData({ ...editData, model: e.target.value })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <input
                            type="number"
                            value={editData.currentPrice}
                            onChange={(e) => setEditData({ ...editData, currentPrice: parseFloat(e.target.value) })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary text-right"
                            step="0.01"
                            min="0"
                          />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <input
                            type="number"
                            value={editData.finalPrice}
                            onChange={(e) => setEditData({ ...editData, finalPrice: parseFloat(e.target.value) })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary text-right"
                            step="0.01"
                            min="0"
                          />
                        </td>
                        <td className="px-6 py-4 text-right text-gray-600 font-semibold">
                          {Math.round(editData.currentPrice - editData.finalPrice)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <input
                            type="number"
                            value={editData.bonus}
                            onChange={(e) => setEditData({ ...editData, bonus: parseFloat(e.target.value) })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary text-right"
                            step="0.01"
                            min="0"
                          />
                        </td>
                        <td className="px-6 py-4 text-center">
                          <input
                            type="date"
                            value={editData.activityStartTime}
                            onChange={(e) => setEditData({ ...editData, activityStartTime: e.target.value })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </td>
                        <td className="px-6 py-4 text-center">
                          <input
                            type="date"
                            value={editData.activityEndTime}
                            onChange={(e) => setEditData({ ...editData, activityEndTime: e.target.value })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={handleSaveEdit}
                            className="text-green-600 hover:text-green-700 font-semibold mr-3"
                          >
                            ✓
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="text-red-600 hover:text-red-700 font-semibold"
                          >
                            ✕
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-4 text-sm text-gray-900 font-medium">{product.sku}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{product.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{product.model}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-right">${product.currentPrice}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-right">${product.finalPrice}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-right font-semibold text-blue-600">${product.priceDifference || Math.round(product.currentPrice - product.finalPrice)}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-right">${product.bonus}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-center">{product.activityStartTime}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 text-center">{product.activityEndTime}</td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleEdit(product)}
                            className="text-primary hover:text-blue-700 font-semibold mr-3"
                          >
                            編輯
                          </button>
                          <button
                            onClick={() => handleDelete(product.sku)}
                            className="text-red-600 hover:text-red-700 font-semibold"
                          >
                            刪除
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 統計資訊 */}
        <div className="mt-6 bg-white border border-border rounded-lg p-4">
          <p className="text-sm text-gray-600">
            總共 <span className="font-bold text-gray-900">{products.length}</span> 件商品
          </p>
        </div>
      </div>
    </div>
  );
}
