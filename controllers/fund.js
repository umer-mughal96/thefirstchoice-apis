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


const getAllUsersFunds = async (req, res, next) => {
	try {
		const allFunds = await Fund.find();
		let job = cron.schedule('36 18 * * tue', function () {
			console.log('running a task every minute');

		});
		job.start();
		res.status(200).json({success: true, funds: allFunds});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};

const updateStatusOfFund = async (req, res, next) => {
	try {
		const {id, status} = req.body;
		const fund = await Fund.findOne({_id: id});
		await Fund.findOneAndUpdate({_id: id}, {$set: {status}}, {new: true});
		const account = await Account.findOne({userId : fund.userId})
		account.totalDeposit += fund.amount;
		await account.save();
		res.status(200).json({success: true, msg: "Status updated!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};

const updateUserAccountFunds = async (req, res, next) => {
	try {
		const {user_id, fund_amount} = req.body;
		const acc = await Account.fndOne({_id: user_id});
		
		acc.total_deposit += fund_amount;
		await acc.save();
		res.status(200).json({success: true, msg: "Funds Updaetd!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};
module.exports = {
	addFunds,
	getUserFunds,
	getAllUsersFunds,
	updateStatusOfFund,
	updateUserAccountFunds
};
