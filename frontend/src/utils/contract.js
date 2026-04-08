import { ethers } from 'ethers';

export const CONTRACT_ADDRESS = '0x9787863F03C5d8D2738f7ff06b8bA90230E92FAe';
export const SEPOLIA_CHAIN_ID = '0xaa36a7';

export const CONTRACT_ABI = [
  {
    "inputs": [
      { "internalType": "string", "name": "asset", "type": "string" },
      { "internalType": "uint256", "name": "currentPrice", "type": "uint256" },
      { "internalType": "uint256", "name": "predictedPrice", "type": "uint256" },
      { "internalType": "string", "name": "decision", "type": "string" }
    ],
    "name": "storeTrade",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getMyTrades",
    "outputs": [
      {
        "components": [
          { "internalType": "address", "name": "trader", "type": "address" },
          { "internalType": "string", "name": "asset", "type": "string" },
          { "internalType": "uint256", "name": "currentPrice", "type": "uint256" },
          { "internalType": "uint256", "name": "predictedPrice", "type": "uint256" },
          { "internalType": "string", "name": "decision", "type": "string" },
          { "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "internalType": "struct TradeLogger.Trade[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
  return accounts[0] || '';
}

export async function ensureSepolia() {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  const chainId = await window.ethereum.request({ method: 'eth_chainId' });
  if (chainId === SEPOLIA_CHAIN_ID) {
    return;
  }

  await window.ethereum.request({
    method: 'wallet_switchEthereumChain',
    params: [{ chainId: SEPOLIA_CHAIN_ID }],
  });
}

export async function getContract() {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS.includes('YOUR_DEPLOYED')) {
    throw new Error('Set CONTRACT_ADDRESS in src/utils/contract.js');
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}

export function parseTrade(item) {
  return {
    trader: item.trader,
    asset: item.asset,
    currentPrice: Number(item.currentPrice),
    predictedPrice: Number(item.predictedPrice),
    decision: item.decision,
    timestamp: Number(item.timestamp),
  };
}
