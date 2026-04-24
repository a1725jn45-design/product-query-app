const STORAGE_KEY = 'products_database';

// 預設商品資料
const defaultProducts = {
  'SKU-001': {
    sku: 'SKU-001',
    name: '無線藍牙耳機',
    model: 'BT-2024-Pro',
    currentPrice: 1299,
    finalPrice: 999,
    bonus: 99,
    priceDifference: 300,
    activityStartTime: '2024-04-20',
    activityEndTime: '2024-05-20',
  },
  'SKU-002': {
    sku: 'SKU-002',
    name: '智能手錶',
    model: 'SW-Elite-X',
    currentPrice: 2499,
    finalPrice: 1999,
    bonus: 199,
    priceDifference: 500,
    activityStartTime: '2024-04-15',
    activityEndTime: '2024-06-15',
  },
  'SKU-003': {
    sku: 'SKU-003',
    name: '行動電源',
    model: 'PB-20000mAh',
    currentPrice: 499,
    finalPrice: 399,
    bonus: 39,
    priceDifference: 100,
    activityStartTime: '2024-04-10',
    activityEndTime: '2024-05-10',
  },
  'SKU-004': {
    sku: 'SKU-004',
    name: '無線充電器',
    model: 'WC-Fast-15W',
    currentPrice: 399,
    finalPrice: 299,
    bonus: 29,
    priceDifference: 100,
    activityStartTime: '2024-04-25',
    activityEndTime: '2024-05-25',
  },
  'SKU-005': {
    sku: 'SKU-005',
    name: '降噪耳機',
    model: 'ANC-Premium',
    currentPrice: 3999,
    finalPrice: 2999,
    bonus: 299,
    priceDifference: 1000,
    activityStartTime: '2024-04-01',
    activityEndTime: '2024-06-01',
  },
};

/**
 * 初始化資料庫
 */
export function initializeDatabase() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
  }
}

/**
 * 取得所有商品
 */
export function getAllProducts() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : defaultProducts;
}

/**
 * 根據貨號查詢商品
 */
export function searchProduct(sku) {
  const products = getAllProducts();
  return products[sku.toUpperCase()] || null;
}

/**
 * 新增商品
 */
export function addProduct(product) {
  const products = getAllProducts();
  const upperSku = product.sku.toUpperCase();
  if (products[upperSku]) {
    throw new Error(`貨號 ${product.sku} 已經存在`);
  }
  const priceDifference = Math.round(product.currentPrice - product.finalPrice);
  products[upperSku] = { 
    ...product, 
    sku: upperSku,
    currentPrice: Math.round(product.currentPrice),
    finalPrice: Math.round(product.finalPrice),
    bonus: Math.round(product.bonus),
    priceDifference: priceDifference,
    activityStartTime: product.activityStartTime || new Date().toISOString().split('T')[0],
    activityEndTime: product.activityEndTime || new Date().toISOString().split('T')[0],
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  return products[upperSku];
}

/**
 * 更新商品
 */
export function updateProduct(sku, updatedData) {
  const products = getAllProducts();
  const upperSku = sku.toUpperCase();
  if (!products[upperSku]) {
    throw new Error(`找不到貨號 ${sku} 的商品`);
  }
  const updated = { ...products[upperSku], ...updatedData, sku: upperSku };
  // 確保所有數字都是整數
  updated.currentPrice = Math.round(updated.currentPrice);
  updated.finalPrice = Math.round(updated.finalPrice);
  updated.bonus = Math.round(updated.bonus);
  // 計算差額
  updated.priceDifference = Math.round(updated.currentPrice - updated.finalPrice);
  // 確保時間欄位
  updated.activityStartTime = updated.activityStartTime || new Date().toISOString().split('T')[0];
  updated.activityEndTime = updated.activityEndTime || new Date().toISOString().split('T')[0];
  products[upperSku] = updated;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  return products[upperSku];
}

/**
 * 刪除商品
 */
export function deleteProduct(sku) {
  const products = getAllProducts();
  const upperSku = sku.toUpperCase();
  if (!products[upperSku]) {
    throw new Error(`找不到貨號 ${sku} 的商品`);
  }
  delete products[upperSku];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

/**
 * 刪除所有商品
 */
export function deleteAllProducts() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
}

/**
 * 重置到預設資料
 */
export function resetToDefault() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
}
