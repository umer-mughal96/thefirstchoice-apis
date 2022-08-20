const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const Fund = require("../models/Fund");
const Account = require("../models/Account");
const Membership = require("../models/Membership");
const cron = require('node-cron');
const {calculateValues} = require("../utils/users");
const Withdraw = require("../models/Withdraw");

const getMyAccountDetails = async (req, res, next) => {
	try {
		const {id} = req.user;
		const account = await Account.findOne({userId: id});
		const withdraws = await Withdraw.find({userId: id, status: {'$in' : ['pending' , 'approved']}});
		const pendingWithdraw = calculateValues(withdraws)
		const membership = await Membership.findOne({userId: id, isActive: true, expired: false});
		if (membership) {
			account.pendingWithdraw = pendingWithdraw;
			return res.status(200).json({success: true, account, membership, totalWithdraws: withdraws.length});
		} else {
			return res.status(200).json({success: true, account, totalWithdraws: withdraws.length});
		}

	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


module.exports = {
	getMyAccountDetails,
};
