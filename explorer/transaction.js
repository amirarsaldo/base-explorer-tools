// explorer/transaction.js

module.exports = {
  parseTransaction: (txData) => ({
    hash: txData.hash,
    from: txData.from,
    to: txData.to,
    value: txData.value,
    fee: txData.fee,
    confirmations: txData.confirmations,
    timestamp: txData.time || txData.timestamp,
  }),
};
