const History = require("../models/History");

const createReceipt = async (receiptObject) => {
  return History.create(receiptObject);
}

const allUserHistories = (query,pagination) => {
	return History.find(query , {} , pagination).sort({$natural:-1});
  }
  

module.exports = { createReceipt,allUserHistories};
