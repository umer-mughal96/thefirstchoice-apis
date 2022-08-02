const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const Fund = require("../models/Fund");
const Membership = require("../models/Membership");

const addMembership = async (req, res, next) => {
	try {

		await Membership.create(req.body);
		res.status(201).json({success: true, msg: "Membership added!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getAllMemberships = async (req, res, next) => {
	try {
		const mermberships = await Membership.find();
		res.status(200).json({success: true, mermberships});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const deleteMemmbership = async (req, res, next) => {
	try {
		const {membership_id} = req.body;
		await Membership.findOneAndDelete({membership_id});
		res.status(200).json({success: true, msg : "Membership deleted!"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};
module.exports = {
	getAllMemberships,
	addMembership,
	deleteMemmbership
};
