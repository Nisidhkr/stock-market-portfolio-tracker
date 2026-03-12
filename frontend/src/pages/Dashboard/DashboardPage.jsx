import React, { useEffect, useMemo, useState } from 'react';
import { getPortfolios } from '../../api/portfolioApi';
import { getTransactions } from '../../api/transactionsApi';
import { getWatchlists } from '../../api/watchlistApi';
import { getAlerts } from '../../api/alertsApi';

export default function DashboardPage() {
  const [portfolios, setPortfolios] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [watchlists, setWatchlists] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [p, t, w, a] = await Promise.all([
          getPortfolios(),
          getTransactions(),
          getWatchlists(),
          getAlerts()
        ]);

        setPortfolios(p.data || []);
        setTransactions(t.data || []);
        setWatchlists(w.data || []);
        setAlerts(a.data || []);
      } catch (error) {
        console.error(error);
      }
    };

    loadData();
  }, []);

  const invested = useMemo(() => {
    return transactions.reduce((sum, item) => {
      if (item.type === 'BUY') return sum + Number(item.quantity) * Number(item.price);
      return sum;
    }, 0);
  }, [transactions]);

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard</h1>
      <div className="page-subtitle">Overview of your portfolio activity</div>

      <div className="grid-4">
        <div className="card">
          <div className="stat-card-title">Total Portfolios</div>
          <div className="stat-card-value">{portfolios.length}</div>
        </div>

        <div className="card">
          <div className="stat-card-title">Transactions</div>
          <div className="stat-card-value">{transactions.length}</div>
        </div>

        <div className="card">
          <div className="stat-card-title">Watchlists</div>
          <div className="stat-card-value">{watchlists.length}</div>
        </div>

        <div className="card">
          <div className="stat-card-title">Total Invested</div>
          <div className="stat-card-value">₹ {invested.toFixed(2)}</div>
        </div>
      </div>

      <div style={{ height: 20 }} />

      <div className="grid-2">
        <div className="card">
          <div className="section-header">
            <h3 style={{ margin: 0 }}>Recent Transactions</h3>
          </div>

          {transactions.length === 0 ? (
            <div className="empty-state">No transactions found.</div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Type</th>
                    <th>Qty</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 5).map((tx) => (
                    <tr key={tx.id}>
                      <td>{tx.symbol}</td>
                      <td>
                        <span className={`badge ${tx.type === 'BUY' ? 'badge-success' : 'badge-danger'}`}>
                          {tx.type}
                        </span>
                      </td>
                      <td>{tx.quantity}</td>
                      <td>{tx.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="section-header">
            <h3 style={{ margin: 0 }}>Active Alerts</h3>
          </div>

          {alerts.length === 0 ? (
            <div className="empty-state">No alerts created yet.</div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Condition</th>
                    <th>Target</th>
                  </tr>
                </thead>
                <tbody>
                  {alerts.slice(0, 5).map((alert) => (
                    <tr key={alert.id}>
                      <td>{alert.symbol}</td>
                      <td>{alert.condition}</td>
                      <td>{alert.target_price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}