// api/explorer-api.js

const fetch = require('node-fetch');

const API_BASE = 'https://api.example-blockchain.com';

module.exports = {
  fetchLatestBlock: async () => {
    const res = await fetch(`${API_BASE}/block/latest`);
    return res.json();
  },

  fetchTransaction: async (txHash) => {
    const res = await fetch(`${API_BASE}/tx/${txHash}`);
    return res.json();
  },

  fetchAddress: async (address) => {
    const res = await fetch(`${API_BASE}/address/${address}`);
    return res.json();
  },

  fetchContract: async (contractAddress) => {
    const res = await fetch(`${API_BASE}/contract/${contractAddress}`);
    return res.json();
  },
};
