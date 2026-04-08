import { useEffect, useState } from 'react';
import { parseTrade } from '../utils/contract';

function HistoryPage({ account, contract }) {
  const [trades, setTrades] = useState([]);
  const [error, setError] = useState('');

  const loadTrades = async () => {
    if (!account || !contract) {
      return;
    }

    try {
      const rows = await contract.getMyTrades();
      const parsed = rows.map(parseTrade).sort((a, b) => b.timestamp - a.timestamp);
      setTrades(parsed);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to fetch trade history');
    }
  };

  useEffect(() => {
    loadTrades();
  }, [account, contract]);

  return (
    <section className="card page">
      <h2>History Page</h2>
      <p>Blockchain-secured logs for your wallet.</p>
      {error && <p className="error">{error}</p>}

      <button onClick={loadTrades} disabled={!account || !contract}>
        Refresh History
      </button>

      <div className="history-grid">
        {trades.length === 0 ? (
          <p className="muted">No trade logs found yet.</p>
        ) : (
          trades.map((trade, index) => (
            <article className="history-card" key={`${trade.timestamp}-${index}`}>
              <h3>{trade.asset}</h3>
              <p>Current: {trade.currentPrice}</p>
              <p>Predicted: {trade.predictedPrice}</p>
              <p>Decision: {trade.decision}</p>
              <p className="muted">{new Date(trade.timestamp * 1000).toLocaleString()}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default HistoryPage;
