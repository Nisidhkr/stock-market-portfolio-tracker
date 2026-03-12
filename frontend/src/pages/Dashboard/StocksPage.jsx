import React, { useEffect, useState } from 'react';
import { getStocks, searchStocks } from '../../api/stocksApi';

export default function StocksPage() {
  const [stocks, setStocks] = useState([]);
  const [q, setQ] = useState('');

  const loadStocks = async () => {
    try {
      const response = q.trim() ? await searchStocks(q) : await getStocks();
      setStocks(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadStocks();
  }, []);

  return (
    <div className="page-container">
      <h1 className="page-title">Stocks</h1>
      <div className="page-subtitle">Browse and search available stocks</div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <input
            className="input"
            placeholder="Search by symbol or company name"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="btn btn-primary" onClick={loadStocks}>Search</button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Company</th>
                <th>Exchange</th>
                <th>Sector</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock) => (
                <tr key={stock.id}>
                  <td>{stock.symbol}</td>
                  <td>{stock.company_name}</td>
                  <td>{stock.exchange}</td>
                  <td>{stock.sector}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {stocks.length === 0 && <div className="empty-state">No stocks found.</div>}
        </div>
      </div>
    </div>
  );
}