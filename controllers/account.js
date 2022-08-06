const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const Fund = require("../models/Fund");
const Account = require("../models/Account");
const cron = require('node-cron')

const getMyAccountDetails = async (req, res, next) => {
	try {
		const {id} = req.user;
		const account = await Account.findOne({userId : id});
		res.status(200).json({success: true, account});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


module.exports = {
	getMyAccountDetails,
};
