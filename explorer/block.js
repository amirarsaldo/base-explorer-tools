// explorer/block.js

module.exports = {
  parseBlock: (blockData) => ({
    hash: blockData.hash,
    height: blockData.height,
    time: blockData.time,
    txCount: blockData.tx.length || 0,
    miner: blockData.miner,
  }),
};
