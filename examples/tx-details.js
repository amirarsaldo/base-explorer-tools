// examples/tx-details.js

const { fetchTransaction } = require('../api/explorer-api');
const { parseTransaction } = require('../explorer/transaction');

const txHash = process.argv[2] || '0x123...';

(async () => {
  const txData = await fetchTransaction(txHash);
  console.log(parseTransaction(txData));
})();
