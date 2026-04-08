function TradingPage({ account, contract, latestPrediction, setStatus }) {
  const handleLogTrade = async () => {
    if (!latestPrediction) {
      setStatus('No prediction available. Run prediction first.');
      return;
    }

    if (!account || !contract) {
      setStatus('Connect wallet before logging trade.');
      return;
    }

    try {
      setStatus('Storing trade on blockchain...');
      const tx = await contract.storeTrade(
        latestPrediction.asset,
        Math.round(latestPrediction.currentPrice),
        Math.round(latestPrediction.predictedPrice),
        latestPrediction.decision
      );
      await tx.wait();
      setStatus('Trade logged on blockchain successfully.');
    } catch (error) {
      setStatus(error.reason || error.message || 'Failed to log trade');
    }
  };

  return (
    <section className="card page">
      <h2>Trading Page</h2>
      {!latestPrediction ? (
        <p>No prediction yet. Open Prediction Dashboard first.</p>
      ) : (
        <div className="trade-box">
          <h3>{latestPrediction.asset}</h3>
          <p>Current Price: {latestPrediction.currentPrice}</p>
          <p>Predicted Price: {latestPrediction.predictedPrice}</p>
          <p>
            Decision: <strong>{latestPrediction.decision}</strong>
          </p>
          <button onClick={handleLogTrade}>Log Trade on Blockchain</button>
        </div>
      )}
    </section>
  );
}

export default TradingPage;
