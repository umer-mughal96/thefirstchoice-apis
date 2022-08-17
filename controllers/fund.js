const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const Fund = require("../models/Fund");
const Account = require("../models/Account");
const cron = require('node-cron');
const {allUserFunds} = require("../services/funds");

const addFunds = async (req, res, next) => {
	try {
		const {id} = req.user;
		req.body.userId = id;
		const fund = await Fund.create(req.body)
		res.status(201).json({success: true, msg: "Fund added!" , fund});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getUserFunds = async (req, res, next) => {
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
		const allFunds = await allUserFunds(query, limitSkip);
		const allFundsLength = await allUserFunds(query);
		let pageLimit;
		let pageNumber;

		if (limit) {
			pageLimit = +limit;
		}

		if (skip) {
			pageNumber = skip / limit;
		}

		const pagination = {
			total: allFundsLength.length,
			pageLimit,
			pageNumber
		};
		res.status(200).json({success: true, funds: allFunds , pagination});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};





module.exports = {
	addFunds,
	getUserFunds,
};
