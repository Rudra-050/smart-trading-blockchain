import { useState } from 'react';
import { getPrediction } from '../utils/api';

function PredictionDashboard({ setStatus, setLatestPrediction }) {
  const [asset, setAsset] = useState('BTC');
  const [pricesText, setPricesText] = useState('62000,62500,63000,63250');
  const [loading, setLoading] = useState(false);

  const handlePredict = async (event) => {
    event.preventDefault();

    const prices = pricesText
      .split(',')
      .map((x) => x.trim())
      .filter((x) => x.length > 0)
      .map((x) => Number(x));

    if (prices.length < 2 || prices.some((x) => Number.isNaN(x))) {
      setStatus('Enter at least two numeric prices separated by commas.');
      return;
    }

    try {
      setLoading(true);
      setStatus('Generating AI prediction...');
      const result = await getPrediction(asset, prices);
      setLatestPrediction(result);
      setStatus('Prediction ready. Go to Trading Page to log it on blockchain.');
    } catch (error) {
      setStatus(error.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card page">
      <h2>Prediction Dashboard</h2>
      <form className="form" onSubmit={handlePredict}>
        <label htmlFor="asset">Asset</label>
        <input id="asset" value={asset} onChange={(e) => setAsset(e.target.value)} placeholder="BTC" />

        <label htmlFor="prices">Recent Prices (comma separated)</label>
        <textarea
          id="prices"
          rows="4"
          value={pricesText}
          onChange={(e) => setPricesText(e.target.value)}
          placeholder="62000,62500,63000,63250"
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Predicting...' : 'Run Prediction'}
        </button>
      </form>
    </section>
  );
}

export default PredictionDashboard;
