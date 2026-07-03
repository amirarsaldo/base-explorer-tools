// examples/latest-block.js

const { fetchLatestBlock } = require('../api/explorer-api');
const { parseBlock } = require('../explorer/block');

(async () => {
  const blockData = await fetchLatestBlock();
  console.log(parseBlock(blockData));
})();
