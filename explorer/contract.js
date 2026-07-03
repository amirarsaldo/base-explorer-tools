// explorer/contract.js

module.exports = {
  parseContract: (contractData) => ({
    address: contractData.address,
    name: contractData.name,
    symbol: contractData.symbol,
    creator: contractData.creator,
    txCount: contractData.txCount,
  }),
};
