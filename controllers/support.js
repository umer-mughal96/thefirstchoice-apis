
const Fund = require("../models/Fund");
const random = require('randomstring');
const Support = require("../models/Support");

const createSupportTicket = async (req, res, next) => {
	try {
		const {id} = req.user;
		const ticketNumber = random.generate({
			length: 6,
			charset: 'numeric'
		});
		req.body.userId = id;
		req.body.ticketNumber = ticketNumber;
		await Support.create(req.body)
		res.status(201).json({success: true, msg: "Fund added!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};






module.exports = {
	createSupportTicket,
};
