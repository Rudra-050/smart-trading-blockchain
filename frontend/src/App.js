import { useMemo, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import PredictionDashboard from './pages/PredictionDashboard';
import TradingPage from './pages/TradingPage';
import HistoryPage from './pages/HistoryPage';
import { connectWallet, ensureSepolia, getContract } from './utils/contract';

function App() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [status, setStatus] = useState('Connect wallet to start trading workflow.');
  const [latestPrediction, setLatestPrediction] = useState(null);

  const shortAddress = useMemo(() => {
    if (!account) {
      return 'Not connected';
    }
    return `${account.slice(0, 6)}...${account.slice(-4)}`;
  }, [account]);

  const handleConnect = async () => {
    try {
      setStatus('Connecting MetaMask...');
      await ensureSepolia();
      const addr = await connectWallet();
      const instance = await getContract();
      setAccount(addr);
      setContract(instance);
      setStatus('Connected to Sepolia.');
    } catch (error) {
      setStatus(error.message || 'Connection failed');
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar card">
        <div>
          <h1>AI Smart Trading + Blockchain</h1>
          <p>Predict price direction and log every trade decision on-chain.</p>
        </div>
        <div className="wallet-box">
          <span>{shortAddress}</span>
          <button onClick={handleConnect}>{account ? 'Reconnect' : 'Connect Wallet'}</button>
        </div>
      </header>

      <nav className="navbar card">
        <Link to="/">Home</Link>
        <Link to="/prediction">Prediction Dashboard</Link>
        <Link to="/trading">Trading Page</Link>
        <Link to="/history">History Page</Link>
      </nav>

      <p className="status">{status}</p>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/prediction"
          element={<PredictionDashboard setStatus={setStatus} setLatestPrediction={setLatestPrediction} />}
        />
        <Route
          path="/trading"
          element={
            <TradingPage
              account={account}
              contract={contract}
              latestPrediction={latestPrediction}
              setStatus={setStatus}
            />
          }
        />
        <Route path="/history" element={<HistoryPage account={account} contract={contract} />} />
      </Routes>
    </div>
  );
}

export default App;
