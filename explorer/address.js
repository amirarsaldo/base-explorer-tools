// explorer/address.js

module.exports = {
  parseAddress: (addressData) => ({
    address: addressData.address,
    balance: addressData.balance,
    received: addressData.received,
    sent: addressData.sent,
    txCount: addressData.txCount,
  }),
};
