import React, { useEffect, useState } from 'react';
import { createPortfolio, getPortfolioById, getPortfolios } from '../../api/portfolioApi';

export default function PortfolioPage() {
  const [name, setName] = useState('');
  const [portfolios, setPortfolios] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [details, setDetails] = useState(null);

  const loadPortfolios = async () => {
    try {
      const response = await getPortfolios();
      const list = response.data || [];
      setPortfolios(list);

      if (!selectedId && list.length > 0) {
        setSelectedId(list[0].id);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const loadDetails = async (id) => {
    if (!id) return;
    try {
      const response = await getPortfolioById(id);
      setDetails(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadPortfolios();
  }, []);

  useEffect(() => {
    if (selectedId) {
      loadDetails(selectedId);
    }
  }, [selectedId]);

  const onCreate = async () => {
    if (!name.trim()) return;

    try {
      await createPortfolio({ name });
      setName('');
      await loadPortfolios();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Portfolio</h1>
      <div className="page-subtitle">Create and inspect your portfolios</div>

      <div className="grid-2">
        <div className="card">
          <h3>Create Portfolio</h3>
          <div className="form-group">
            <label className="label">Portfolio Name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Long term portfolio"
            />
          </div>
          <button className="btn btn-primary" onClick={onCreate}>Create</button>

          <div style={{ height: 20 }} />

          <h3>Your Portfolios</h3>
          <div style={{ display: 'grid', gap: 10 }}>
            {portfolios.map((p) => (
              <button
                key={p.id}
                className="btn btn-outline"
                onClick={() => setSelectedId(p.id)}
                style={{
                  textAlign: 'left',
                  borderColor: Number(selectedId) === p.id ? '#4da3ff' : undefined
                }}
              >
                {p.name}
              </button>
            ))}
            {portfolios.length === 0 && <div className="empty-state">No portfolios yet.</div>}
          </div>
        </div>

        <div className="card">
          <h3>Portfolio Details</h3>

          {!details ? (
            <div className="empty-state">Select a portfolio to view details.</div>
          ) : (
            <>
              <div style={{ marginBottom: 14, fontWeight: 700 }}>{details.portfolio?.name}</div>

              <h4>Holdings</h4>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Symbol</th>
                      <th>Company</th>
                      <th>Qty</th>
                      <th>Avg Buy Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(details.holdings || []).map((h) => (
                      <tr key={h.stock_id}>
                        <td>{h.symbol}</td>
                        <td>{h.company_name}</td>
                        <td>{h.quantity}</td>
                        <td>{Number(h.avgBuyPrice).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {(details.holdings || []).length === 0 && (
                  <div className="empty-state">No holdings available.</div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}