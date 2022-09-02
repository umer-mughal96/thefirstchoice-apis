const Account = require("../../models/Account");
const Membership = require("../../models/Membership");
const Fund = require("../../models/Fund");
const History = require("../../models/History");
const Support = require("../../models/Support");
const userServices = require("../../services/user");
const bcrypt = require("bcrypt");
const Reply = require("../../models/Reply");
const {allUserFunds} = require("../../services/funds");
const Withdraw = require("../../models/Withdraw");

const blockUser = async (req, res, next) => {
	try {
		const {userId} = req.body;
		if (!userId) {
			return res.status(400).json({success: false, msg: "User Id required"});
		}
		const user = await userServices.getUser({_id: userId});
		if (!user) {
			return res.status(400).json({success: false, msg: "Invalid User"});
		}
		user.blocked = true;
		await user.save();
		return res.status(200).json({success: true, msg: "Sucessfully blocked!"});
	} catch (err) {
		console.log("🚀 ~ file: index.js ~ line 25 ~ blockUser ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};

const unBlockUser = async (req, res, next) => {
	try {
		const {userId} = req.body;
		if (!userId) {
			return res.status(400).json({success: false, msg: "User Id required"});
		}
		const user = await userServices.getUser({_id: userId});
		if (!user) {
			return res.status(400).json({success: false, msg: "Invalid User"});
		}
		user.blocked = false;
		await user.save();
		return res.status(200).json({success: true, msg: "Sucessfully unblocked!"});
	} catch (err) {
		console.log("🚀 ~ file: index.js ~ line 43 ~ unBlockUser ~ err", err)
		res.status(500).json({success: false, error: err.message});
	}
};


const userEmailActivationBypass = async (req, res, next) => {
	try {
		const {userId, activated} = req.body;
		if (!userId) {
			return res.status(400).json({success: false, msg: "User Id required"});
		}
		const user = await userServices.getUser({_id: userId});
		if (!user) {
			return res.status(400).json({success: false, msg: "Invalid User"});
		}
		user.activated = activated;
		await user.save();
		return res.status(200).json({success: true});
	} catch (err) {
		console.log(err);
		res.status(500).json({success: false, error: err.message});
	}
};

const updateStatusOfFund = async (req, res, next) => {
	try {
		const {id, status, reason} = req.body;
		if (!id || !status) {
			return res.status(400).json({success: false, msg: "Params Required!"});
		}
		if (status == 'approved') {
			const fund = await Fund.findOne({_id: id});
			await Fund.findOneAndUpdate({_id: id}, {$set: {status}}, {new: true});
			const account = await Account.findOne({userId: fund.userId})
			account.totalDeposit += fund.amount;
			const receipt = {
				from: req.user.id,
				to: fund.userId,
				receiptType: 'fund-approved',
				userId: fund.userId,
				amount: fund.amount,
			}
			await History.create(receipt);
			await account.save();
			return res.status(200).json({success: true, msg: "Status updated!"});
		} else if (status == 'cancelled') {
			await Fund.findOneAndUpdate({_id: id}, {$set: {status, reason}}, {new: true});
			res.status(200).json({success: true, msg: "Status updated!"});
		}
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const addFundsToUserAccountManually = async (req, res, next) => {
	try {
		const {userId, fundAmount} = req.body;
		console.log(userId)
		if (!userId || !fundAmount) {
			return res.status(400).json({success: false, msg: "required params missing!"})
		}
		const {id} = req.user;
		const acc = await Account.findOne({userId: userId});
		console.log(acc)
		const receipt = {
			from: id,
			to: userId,
			receiptType: 'e-money-transfer',
			userId: userId,
			amount: fundAmount
		}
		await History.create(receipt);
		acc.totalDeposit = fundAmount;
		await acc.save();
		res.status(200).json({success: true, msg: "Funds Updaetd!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};

const getAllUsersFunds = async (req, res, next) => {
	try {
		const {limit, skip, status} = req.query;

		var query = {};
		if (status || !status && status != undefined) {
			query["status"] = status
		}
		const limitSkip = {
			limit: +limit, skip: +skip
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
		res.status(200).json({success: true, pagination, funds: allFunds});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};

const getAllWithdrawl = async (req, res, next) => {
	try {
		const {limit, skip, status} = req.query;
		var query = {};
		if (status || !status && status != undefined) {
			query["status"] = status
		}
		const limitSkip = {
			limit: +limit, skip: +skip
		}

		const allWithdraws = await Withdraw.find(query, {}, limitSkip).populate('userId', 'username').sort({$natural: -1})
		const allWithdrawsLength = await Withdraw.find(query)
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
		res.status(200).json({success: true, pagination, withdraws: allWithdraws});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};

const getAllSupportTickets = async (req, res, next) => {
	try {
		const {limit, skip, status} = req.query;

		var query = {};
		if (status || !status && status != undefined) {
			query["status"] = status
		}
		const limitSkip = {
			limit: +limit, skip: +skip
		}

		const allSupports = await Support.find(query, {}, limitSkip).populate('userId', 'username').sort({$natural: -1})
		const allSupportsLength = await Support.find(query)
		let pageLimit;
		let pageNumber;

		if (limit) {
			pageLimit = +limit;
		}

		if (skip) {
			pageNumber = skip / limit;
		}

		const pagination = {
			total: allSupportsLength.length,
			pageLimit,
			pageNumber
		};
		res.status(200).json({success: true, pagination, supports: allSupports});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};



const changeUserPasswordManually = async (req, res, next) => {
	try {
		const {username, password} = req.body;
		if (!username && !password) {
			return res.status(400).json({success: false, msg: 'Invalid Data!'});
		}

		const salt = await bcrypt.genSalt(10);
		let newDcryptPassword = await bcrypt.hash(password, salt);
		await User.findOneAndUpdate({username}, {$set: {password: newDcryptPassword}}, {new: true});
		res.status(200).json({success: true, msg: 'Password Updated!'});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const updateNetworker = async (req, res, next) => {
	try {
		const {networker, id, roiStart} = req.body;
		if (networker == undefined) {
			return res.status(400).json({success: false, msg: 'Invalid Data!'});
		}

		await Membership.findOneAndUpdate({userId: id, expired: false}, {$set: {networker, roiStart}}, {new: true});
		res.status(200).json({success: true, msg: 'Networker added!'});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const replyTicket = async (req, res, next) => {
	try {
		const {ticketNumber, text} = req.body;
		if (!ticketNumber && !text) {
			return res.status(400).json({success: false, msg: 'Information Required!'});
		}
		const {id} = req.user
		req.body.userId = id;
		const reply = await Reply.create(req.body);
		res.status(201).json({success: true, msg: 'Replied Success!', reply});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};

const getAllRepliesOfTicket = async (req, res, next) => {
	try {
		const {ticketNumber} = req.query;
		if (!ticketNumber) {
			return res.status(400).json({success: false, msg: 'Information Required!'});
		}
		const replies = await Reply.find({ticketNumber}).populate('userId', 'username');
		res.status(200).json({success: true, replies});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const approveWithdraw = async (req, res, next) => {
	try {
		const {sn, status, reason, trxId} = req.body;
		if (!sn || !status) {
			return res.status(400).json({success: false, msg: 'Information Required!'});
		}
		if (status == 'cancelled' && reason) {
			await Withdraw.findOneAndUpdate({serialNumber: sn}, {$set: {status, reason: reason ? reason : '- - -'}}, {new: true});
			return res.status(200).json({success: false, msg: 'Withdraw cancelled!'});
		}
		if (status == 'approved' && trxId) {
			const withdraw = await Withdraw.findOneAndUpdate({serialNumber: sn}, {$set: {status, reason: reason ? reason : '- - -', txId: trxId ? trxId : '- - -'}}, {new: true});
			const account = await Account.findOne({userId: withdraw.userId})
			account.pendingWithdraw -= withdraw.amount;
			account.totalWithdraw += withdraw.amount;
			await account.save()
			return res.status(200).json({success: true, msg: 'Withdraw approved!'});
		}
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getUserAllDetail = async (req, res, next) => {
	try {
		const {username} = req.query;
		if (!username) {
			return res.status(400).json({success: false, msg: 'Information Required!'});
		}
		const user = await userServices.getUser({username});
		const membership = await Membership.findOne({userId: user._id});
		const account = await Account.findOne({userId: user._id});
		const details = {
			user,
			membership,
			account
		}
		res.status(200).json({success: true, details});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getUsersByUsername = async (req, res, next) => {
	try {
		const {username} = req.body;
		const users = await userServices.searchUsersByName(username);
		res.status(200).json({success: true, users});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getWithdrawById = async (req, res, next) => {
	try {
		const {id} = req.query;
		const withdraw = await Withdraw.findOne({_id: id}).populate('userId','username');;
		res.status(200).json({success: true, withdraw});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getTicketById = async (req, res, next) => {
	try {
		const {id} = req.query;
		const ticket = await Support.findOne({_id: id});
		res.status(200).json({success: true, ticket});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getFundById = async (req, res, next) => {
	try {
		const {id} = req.query;
		const fund = await Fund.findOne({_id: id}).populate('userId','username');
		res.status(200).json({success: true, fund});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


module.exports = {
	getFundById,
	blockUser,
	unBlockUser,
	userEmailActivationBypass,
	addFundsToUserAccountManually,
	updateStatusOfFund,
	getAllUsersFunds,
	changeUserPasswordManually,
	replyTicket,
	getWithdrawById,
	getUserAllDetail,
	approveWithdraw,
	getUsersByUsername,
	getAllWithdrawl,
	getAllSupportTickets,
	getTicketById,
	getAllRepliesOfTicket,
	updateNetworker
};
