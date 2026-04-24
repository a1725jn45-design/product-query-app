/**
 * 導出商品為 CSV 格式
 */
export function exportToCSV(products) {
  const headers = ['貨號', '商品名稱', '型號', '現售價', '最終價', '差額', '獎金', '活動開始時間', '活動結束時間'];
  const rows = Object.values(products).map(product => [
    product.sku,
    product.name,
    product.model,
    product.currentPrice,
    product.finalPrice,
    product.priceDifference || Math.round(product.currentPrice - product.finalPrice),
    product.bonus,
    product.activityStartTime,
    product.activityEndTime,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  return csvContent;
}

/**
 * 導出商品為 JSON 格式
 */
export function exportToJSON(products) {
  return JSON.stringify(
    Object.values(products).map(p => ({
      sku: p.sku,
      name: p.name,
      model: p.model,
      currentPrice: p.currentPrice,
      finalPrice: p.finalPrice,
      priceDifference: p.priceDifference,
      bonus: p.bonus,
      activityStartTime: p.activityStartTime,
      activityEndTime: p.activityEndTime,
    })),
    null,
    2
  );
}

/**
 * 下載文件
 */
export function downloadFile(content, filename, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * 解析 CSV 內容
 */
function parseCSV(csvContent) {
  const lines = csvContent.trim().split('\n');
  if (lines.length < 2) {
    throw new Error('CSV 文件格式不正確');
  }

  // 跳過標題行
  const dataLines = lines.slice(1);
  const products = {};

  dataLines.forEach((line, index) => {
    // 簡單的 CSV 解析（處理引號）
    const cells = line.match(/"([^"]*)"|([^,]+)/g) || [];
    const values = cells.map(cell => cell.replace(/^"|"$/g, '').trim());

    if (values.length < 3) {
      throw new Error(`第 ${index + 2} 行格式不正確`);
    }

    const [sku, name, model, currentPrice, finalPrice, priceDifference, bonus, activityStartTime, activityEndTime] = values;

    if (!sku || !name || !model) {
      throw new Error(`第 ${index + 2} 行缺少必要欄位（貨號、商品名稱、型號）`);
    }

    const upperSku = sku.toUpperCase();
    const currentPriceNum = Math.round(parseFloat(currentPrice) || 0);
    const finalPriceNum = Math.round(parseFloat(finalPrice) || 0);
    const priceDiffNum = Math.round(parseFloat(priceDifference) || (currentPriceNum - finalPriceNum));
    products[upperSku] = {
      sku: upperSku,
      name,
      model,
      currentPrice: currentPriceNum,
      finalPrice: finalPriceNum,
      priceDifference: priceDiffNum,
      bonus: Math.round(parseFloat(bonus) || 0),
      activityStartTime: activityStartTime || new Date().toISOString().split('T')[0],
      activityEndTime: activityEndTime || new Date().toISOString().split('T')[0],
    };
  });

  return products;
}

/**
 * 解析 JSON 內容
 */
function parseJSON(jsonContent) {
  try {
    const data = JSON.parse(jsonContent);
    const products = {};

    // 支援兩種格式：陣列或物件
    const items = Array.isArray(data) ? data : Object.values(data);

    items.forEach((item, index) => {
      if (!item.sku || !item.name || !item.model) {
        throw new Error(`第 ${index + 1} 項缺少必要欄位（sku、name、model）`);
      }

      const upperSku = item.sku.toUpperCase();
      const currentPrice = Math.round(parseFloat(item.currentPrice) || 0);
      const finalPrice = Math.round(parseFloat(item.finalPrice) || 0);
      const priceDifference = Math.round(parseFloat(item.priceDifference) || (currentPrice - finalPrice));
      products[upperSku] = {
        sku: upperSku,
        name: item.name,
        model: item.model,
        currentPrice: currentPrice,
        finalPrice: finalPrice,
        priceDifference: priceDifference,
        bonus: Math.round(parseFloat(item.bonus) || 0),
        activityStartTime: item.activityStartTime || new Date().toISOString().split('T')[0],
        activityEndTime: item.activityEndTime || new Date().toISOString().split('T')[0],
      };
    });

    return products;
  } catch (err) {
    throw new Error(`JSON 格式不正確: ${err.message}`);
  }
}

/**
 * 導入商品（支援 CSV 和 JSON）
 */
export function importProducts(fileContent, fileType) {
  if (fileType === 'csv') {
    return parseCSV(fileContent);
  } else if (fileType === 'json') {
    return parseJSON(fileContent);
  } else {
    throw new Error('不支援的文件格式');
  }
}

/**
 * 讀取文件內容
 */
export function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error('文件讀取失敗'));
    reader.readAsText(file);
  });
}

/**
 * 驗證導入的商品
 */
export function validateImportedProducts(products) {
  const errors = [];
  const warnings = [];

  Object.entries(products).forEach(([sku, product]) => {
    if (!sku || !product.name || !product.model) {
      errors.push(`商品 ${sku} 缺少必要欄位`);
    }

    if (product.currentPrice < 0 || product.finalPrice < 0 || product.bonus < 0) {
      warnings.push(`商品 ${sku} 包含負數價格`);
    }

    if (product.currentPrice < product.finalPrice) {
      warnings.push(`商品 ${sku} 的現售價低於最終價`);
    }
  });

  return { errors, warnings };
}
