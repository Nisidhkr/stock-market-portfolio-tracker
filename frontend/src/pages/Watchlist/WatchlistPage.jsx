import React, { useEffect, useState } from 'react';
import { addWatchlistItem, createWatchlist, getWatchlists, removeWatchlistItem } from '../../api/watchlistApi';
import { getStocks } from '../../api/stocksApi';

export default function WatchlistPage() {
  const [watchlists, setWatchlists] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [name, setName] = useState('');
  const [selectedWatchlist, setSelectedWatchlist] = useState('');
  const [selectedStock, setSelectedStock] = useState('');

  const loadData = async () => {
    try {
      const [wRes, sRes] = await Promise.all([getWatchlists(), getStocks()]);
      const watchlistData = wRes.data || [];
      setWatchlists(watchlistData);
      setStocks(sRes.data || []);

      if (!selectedWatchlist && watchlistData.length > 0) {
        setSelectedWatchlist(watchlistData[0].id);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onCreate = async () => {
    if (!name.trim()) return;
    await createWatchlist({ name });
    setName('');
    await loadData();
  };

  const onAddStock = async () => {
    if (!selectedWatchlist || !selectedStock) return;
    await addWatchlistItem(selectedWatchlist, { stock_id: Number(selectedStock) });
    setSelectedStock('');
    await loadData();
  };

  const onRemove = async (watchlistId, stockId) => {
    await removeWatchlistItem(watchlistId, stockId);
    await loadData();
  };

  const currentWatchlist = watchlists.find((w) => w.id === Number(selectedWatchlist));

  return (
    <div className="page-container">
      <h1 className="page-title">Watchlists</h1>
      <div className="page-subtitle">Manage your stock watchlists</div>

      <div className="grid-2">
        <div className="card">
          <h3>Create Watchlist</h3>

          <div className="form-group">
            <label className="label">Watchlist Name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My favorite stocks"
            />
          </div>

          <button className="btn btn-primary" onClick={onCreate}>Create</button>

          <div style={{ height: 20 }} />

          <h3>Select Watchlist</h3>
          <select
            className="select"
            value={selectedWatchlist}
            onChange={(e) => setSelectedWatchlist(e.target.value)}
          >
            <option value="">Select watchlist</option>
            {watchlists.map((w) => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>

          <div style={{ height: 20 }} />

          <h3>Add Stock</h3>
          <select
            className="select"
            value={selectedStock}
            onChange={(e) => setSelectedStock(e.target.value)}
          >
            <option value="">Select stock</option>
            {stocks.map((s) => (
              <option key={s.id} value={s.id}>{s.symbol} - {s.company_name}</option>
            ))}
          </select>

          <div style={{ height: 12 }} />
          <button className="btn btn-primary" onClick={onAddStock}>Add to Watchlist</button>
        </div>

        <div className="card">
          <h3>Watchlist Items</h3>

          {!currentWatchlist ? (
            <div className="empty-state">Select a watchlist to view items.</div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Company</th>
                    <th>Exchange</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {(currentWatchlist.items || []).map((item) => (
                    <tr key={item.id}>
                      <td>{item.symbol}</td>
                      <td>{item.company_name}</td>
                      <td>{item.exchange}</td>
                      <td>
                        <button
                          className="btn btn-outline"
                          onClick={() => onRemove(currentWatchlist.id, item.stock_id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {(currentWatchlist.items || []).length === 0 && (
                <div className="empty-state">No stocks in this watchlist.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}