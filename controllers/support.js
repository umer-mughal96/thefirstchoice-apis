
const Fund = require("../models/Fund");
const random = require('randomstring');
const Support = require("../models/Support");

const createSupportTicket = async (req, res, next) => {
	try {
		const {id} = req.user;
		req.body.userId = id;
		await Support.create(req.body)
		res.status(201).json({success: true, msg: "Ticket created!"});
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
		const allTickets = await Support.find(query,{},limitSkip)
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




module.exports = {
	createSupportTicket,
	getAllTickets
};
