const History = require("../models/History");

const createReceipt = async (receiptObject) => {
  return History.create(receiptObject);
}

const allUserHistories = (query,pagination) => {
	return History.find(query , {} , pagination);
  }
  

module.exports = { createReceipt,allUserHistories};
