
const Fund = require("../models/Fund");
const random = require('randomstring');
const Support = require("../models/Support");
const Reply = require("../models/Reply");
const Withdraw = require("../models/Withdraw");
const Account = require("../models/Account");

const createWithdraw = async (req, res, next) => {
	try {
		const {id} = req.user;
		const {amount} = req.body;
		req.body.userId = id;
		if (!amount) {
			return res.status(400).json({success: false, msg: "Required Params!"})
		}
		 
		let fee = 2;
		let total = amount - fee;
		const account = await Account.findOne({userId: id})
		const withdraw = await Withdraw.create({amount : total ,userId  : id})
		account.pendingWithdraw += total;
		account.totalBalance -= amount;
		await account.save();
		res.status(201).json({success: true, msg: "Withdraw created!", withdraw});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getAllWithdraws = async (req, res, next) => {
	try {
		const {id} = req.user;
		// const allFunds = await Fund.find({userId: id});
		const {limit, skip} = req.query;

		var query = {};
		const limitSkip = {
			limit: +limit, skip: +skip
		}
		query = {
			userId: id
		}
		const allWithdraws = await Withdraw.find(query, {}, limitSkip).sort({$natural:-1})
		const allWithdrawsLength = await Withdraw.find(query);
		let pageLimit;
		let pageNumber;

		if (limit) {
			pageLimit = +limit;
		}

		if (skip) {
			pageNumber = skip / limit;
		}

		const pagination = {
			total: allWithdrawsLength.length,
			pageLimit,
			pageNumber
		};
		res.status(200).json({success: true, withdraws: allWithdraws, pagination});

	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};







module.exports = {
	createWithdraw,
	getAllWithdraws,
};
