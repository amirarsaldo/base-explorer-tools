// examples/wallet-history.js

const { fetchAddress } = require('../api/explorer-api');
const { parseAddress } = require('../explorer/address');

const address = process.argv[2] || '0xabc...';

(async () => {
  const addressData = await fetchAddress(address);
  console.log(parseAddress(addressData));
})();
