const Account = require("../models/Account");
const History = require("../models/History");
const {getCompanyAccount} = require("../services/user");

const generateReceipt = async ({from, to, receiptType, amount, userId , level}) => {
	try {
		const receipt = {
			from,
			to,
			receiptType,
			userId,
			amount,
			level
		}
		const toAccount = await Account.findOne({userId : to});
		toAccount.referralEarning += amount;
		await toAccount.save()
		await History.create(receipt);
	} catch (error) {
		console.log("🚀 ~ file: receipt.js ~ line 5 ~ generateReceipt ~ error", error)

	}
}




module.exports = {generateReceipt}