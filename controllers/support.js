
const Fund = require("../models/Fund");
const random = require('randomstring');
const Support = require("../models/Support");
const Reply = require("../models/Reply");

const createSupportTicket = async (req, res, next) => {
	try {
		const {id} = req.user;
		req.body.userId = id;
		const ticket  =await Support.create(req.body)
		res.status(201).json({success: true, msg: "Ticket created!",ticket});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getAllTickets = async (req, res, next) => {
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
		const allTickets = await Support.find(query,{},limitSkip).sort({$natural:-1})
		const allTicketsLength = await Support.find(query);
		let pageLimit;
		let pageNumber;

		if (limit) {
			pageLimit = +limit;
		}

		if (skip) {
			pageNumber = skip / limit;
		}

		const pagination = {
			total: allTicketsLength.length,
			pageLimit,
			pageNumber
		};
		res.status(200).json({success: true, tickets: allTickets, pagination});

	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const replyTicket = async (req, res, next) => {
	try {
		const {id} = req.user;
		const {ticketNumber ,text} = req.body;
		if(!ticketNumber|| !text) {
			return res.status(400).json({success : false , msg : "Required Params!"})
		}
		await Reply.create(req.body)
		res.status(201).json({success: true, msg: "Reply sent!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};




module.exports = {
	createSupportTicket,
	getAllTickets,
	replyTicket
};
