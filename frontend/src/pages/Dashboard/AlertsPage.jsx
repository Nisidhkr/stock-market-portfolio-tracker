import React, { useEffect, useState } from 'react';
import { createAlert, deleteAlert, getAlerts } from '../../api/alertsApi';
import { getStocks } from '../../api/stocksApi';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [form, setForm] = useState({
    stock_id: '',
    target_price: '',
    condition: 'ABOVE'
  });

  const loadData = async () => {
    try {
      const [aRes, sRes] = await Promise.all([getAlerts(), getStocks()]);
      setAlerts(aRes.data || []);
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
      await createAlert({
        stock_id: Number(form.stock_id),
        target_price: Number(form.target_price),
        condition: form.condition
      });
      setForm({
        stock_id: '',
        target_price: '',
        condition: 'ABOVE'
      });
      await loadData();
    } catch (error) {
      console.error(error);
    }
  };

  const onDelete = async (id) => {
    await deleteAlert(id);
    await loadData();
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Alerts</h1>
      <div className="page-subtitle">Create simple price alerts</div>

      <div className="grid-2">
        <div className="card">
          <h3>Create Alert</h3>

          <form onSubmit={onSubmit}>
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
              <label className="label">Condition</label>
              <select
                className="select"
                value={form.condition}
                onChange={(e) => setForm({ ...form, condition: e.target.value })}
              >
                <option value="ABOVE">ABOVE</option>
                <option value="BELOW">BELOW</option>
              </select>
            </div>

            <div className="form-group">
              <label className="label">Target Price</label>
              <input
                className="input"
                value={form.target_price}
                onChange={(e) => setForm({ ...form, target_price: e.target.value })}
                placeholder="Enter target price"
              />
            </div>

            <button className="btn btn-primary">Create Alert</button>
          </form>
        </div>

        <div className="card">
          <h3>All Alerts</h3>

          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Condition</th>
                  <th>Target</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {alerts.map((alert) => (
                  <tr key={alert.id}>
                    <td>{alert.symbol}</td>
                    <td>{alert.condition}</td>
                    <td>{alert.target_price}</td>
                    <td>
                      <button className="btn btn-outline" onClick={() => onDelete(alert.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {alerts.length === 0 && <div className="empty-state">No alerts available.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}