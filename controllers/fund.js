const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const Fund = require("../models/Fund");
const Account = require("../models/Account");
const cron = require('node-cron')

const addFunds = async (req, res, next) => {
	try {
		const {id} = req.user;
		req.body.userId = id;
		await Fund.create(req.body)
		res.status(201).json({success: true, msg: "Fund added!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getUserFunds = async (req, res, next) => {
	try {
		const {id} = req.user;
		const allFunds = await Fund.find({userId: id});
		res.status(200).json({success: true, funds: allFunds});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};





module.exports = {
	addFunds,
	getUserFunds,
};
