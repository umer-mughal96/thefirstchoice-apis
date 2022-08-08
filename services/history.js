const History = require("../models/History");

const createReceipt = async (receiptObject) => {
  return History.create(receiptObject);
}

module.exports = { createReceipt};
