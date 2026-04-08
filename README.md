# AI-Based Smart Trading System with Blockchain Logging

A full prototype that predicts asset prices using Python ML and stores trading decisions on Ethereum for transparent logs.

## Structure
- contracts/TradeLogger.sol
- ai-backend/
- frontend/

## Features
- Input stock or crypto price series
- AI prediction for next price
- Trade decision: BUY, SELL, HOLD
- Store trade logs on blockchain
- Retrieve wallet-specific trade history

## 1) Deploy Contract on Remix
1. Open Remix IDE.
2. Create TradeLogger.sol and paste code from contracts/TradeLogger.sol.
3. Compile with Solidity 0.8.20.
4. Deploy via Injected Provider using MetaMask on Sepolia.
5. Copy deployed contract address.

## 2) Configure Frontend
1. Open frontend/src/utils/contract.js.
2. Replace CONTRACT_ADDRESS with deployed address.

## 3) Run AI Backend
1. Open terminal in ai-backend.
2. Create and activate virtual environment.
3. Install dependencies from requirements.txt.
4. Run python app.py.

API runs at http://localhost:5001

## 4) Run Frontend
1. Open terminal in frontend.
2. Run npm install.
3. Run npm start.

App runs at http://localhost:3000

## Pages
- Home
- Prediction Dashboard
- Trading Page
- History Page
