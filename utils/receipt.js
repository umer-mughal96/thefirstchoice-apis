const History = require("../models/History")

const generateReceipt = async ({from, to, receiptType, amount, userId}) => {
	try {
		const receipt = {
			from,
			to,
			receiptType,
			userId,
			amount,
		}

		await History.create(receipt)

		// await History.create()
	} catch (error) {
		console.log("🚀 ~ file: receipt.js ~ line 5 ~ generateReceipt ~ error", error)

	}
}




module.exports = {generateReceipt}