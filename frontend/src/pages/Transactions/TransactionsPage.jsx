import React, { useEffect, useState } from 'react';
import { createTransaction, deleteTransaction, getTransactions } from '../../api/transactionsApi';
import { getPortfolios } from '../../api/portfolioApi';
import { getStocks } from '../../api/stocksApi';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [portfolios, setPortfolios] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [form, setForm] = useState({
    portfolio_id: '',
    stock_id: '',
    type: 'BUY',
    quantity: '',
    price: '',
    transaction_date: ''
  });

  const loadData = async () => {
    try {
      const [txRes, pRes, sRes] = await Promise.all([
        getTransactions(),
        getPortfolios(),
        getStocks()
      ]);

      setTransactions(txRes.data || []);
      setPortfolios(pRes.data || []);
      setStocks(sRes.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      await createTransaction(form);
      setForm({
        portfolio_id: '',
        stock_id: '',
        type: 'BUY',
        quantity: '',
        price: '',
        transaction_date: ''
      });
      await loadData();
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || 'Failed to create transaction');
    }
  };

  const onDelete = async (id) => {
    try {
      await deleteTransaction(id);
      await loadData();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Transactions</h1>
      <div className="page-subtitle">Add buy and sell transactions</div>

      <div className="grid-2">
        <div className="card">
          <h3>Create Transaction</h3>

          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label className="label">Portfolio</label>
              <select
                className="select"
                value={form.portfolio_id}
                onChange={(e) => setForm({ ...form, portfolio_id: e.target.value })}
              >
                <option value="">Select portfolio</option>
                {portfolios.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="label">Stock</label>
              <select
                className="select"
                value={form.stock_id}
                onChange={(e) => setForm({ ...form, stock_id: e.target.value })}
              >
                <option value="">Select stock</option>
                {stocks.map((s) => (
                  <option key={s.id} value={s.id}>{s.symbol} - {s.company_name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="label">Type</label>
              <select
                className="select"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="BUY">BUY</option>
                <option value="SELL">SELL</option>
              </select>
            </div>

            <div className="form-group">
              <label className="label">Quantity</label>
              <input
                className="input"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="label">Price</label>
              <input
                className="input"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="label">Transaction Date</label>
              <input
                className="input"
                type="datetime-local"
                value={form.transaction_date}
                onChange={(e) => setForm({ ...form, transaction_date: e.target.value })}
              />
            </div>

            <button className="btn btn-primary">Create Transaction</button>
          </form>
        </div>

        <div className="card">
          <h3>All Transactions</h3>

          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Portfolio</th>
                  <th>Stock</th>
                  <th>Type</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td>{tx.portfolio_name}</td>
                    <td>{tx.symbol}</td>
                    <td>
                      <span className={`badge ${tx.type === 'BUY' ? 'badge-success' : 'badge-danger'}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td>{tx.quantity}</td>
                    <td>{tx.price}</td>
                    <td>
                      <button className="btn btn-outline" onClick={() => onDelete(tx.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {transactions.length === 0 && <div className="empty-state">No transactions yet.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}