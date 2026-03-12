const calculateAverageBuyPrice = (transactions = []) => {
  let totalQty = 0;
  let totalCost = 0;

  for (const tx of transactions) {
    if (tx.type === 'BUY') {
      totalQty += Number(tx.quantity);
      totalCost += Number(tx.quantity) * Number(tx.price);
    }
  }

  if (totalQty === 0) return 0;
  return totalCost / totalQty;
};

const calculateHoldingQuantity = (transactions = []) => {
  let qty = 0;

  for (const tx of transactions) {
    if (tx.type === 'BUY') qty += Number(tx.quantity);
    if (tx.type === 'SELL') qty -= Number(tx.quantity);
  }

  return qty;
};

module.exports = {
  calculateAverageBuyPrice,
  calculateHoldingQuantity
};