const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const userServices = require('../services/user');
const Account = require("../models/Account");
const User = require("../models/User");
const {calculateValues} = require("../utils/users");
const Anouncement = require("../models/Anouncement");

const updateuserDetails = async (req, res, next) => {
	try {
		const {id} = req.user;
		const {oldPassword, newPassword} = req.body;
		const user = await getUser({_id: id});

		if (oldPassword && newPassword) {
			const isMatch = await bcrypt.compare(oldPassword, user.password);
			if (!isMatch) res.status(404).json({success: true, msg: "Invalid Credentials!"})
			const salt = await bcrypt.genSalt(10);
			let newHashedPassword = await bcrypt.hash(newPassword, salt);
			await updateUser(id, {password: newHashedPassword})
			return res.status(200).json({success: true, msg: "User Updated Successfully"});
		}

		await updateUser(id, req.body)
		res.status(200).json({success: true, msg: "User Updated Successfully"});
	} catch (err) {
		console.log("🚀 ~ file: user.js ~ line 145 ~ stripePayment ~ err", err);
		res.status(500).json({success: false, error: err.message});
	}
};


const getAllUsers = async (req, res, next) => {
	try {
		const {limit, skip, activated, username} = req.query;
		console.log("🚀 ~ file: user.js ~ line 31 ~ getAllUsers ~ activated", activated)

		var query = {};
		if (activated || !activated && activated != undefined) {
			query["activated"] = activated
		}

		if (username) {
			query["username"] = {
				"$regex": username, "$options": "i"
			};
		}
		const limitSkip = {
			limit: +limit, skip: +skip
		}

		const allUsers = await userServices.getAllUsers(query, limitSkip);
		const allUsersLength = await userServices.getAllUsers(query);
		let pageLimit;
		let pageNumber;

		if (limit) {
			pageLimit = +limit;
		}

		if (skip) {
			pageNumber = skip / limit;
		}

		const pagination = {
			total: allUsersLength.length,
			pageLimit,
			pageNumber
		};
		res.status(200).json({success: true, pagination, users: allUsers});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};


const getMessage = async (req, res, next) => {
	try {
		const anouncement = await Anouncement.find();
		res.status(200).json({success: true, anouncement});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};

const updateMessage = async (req, res, next) => {
	try {
		const {message} = req.body;
		const anouncement = await Anouncement.find();
		console.log(anouncement)
		anouncement[0].message = message;
		await anouncement[0].save();
		res.status(200).json({success: true, anouncement});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};

const uploadProfileImage = async (req, res, next) => {
	try {
		const {id} = req.user;
		const {profileImage} = req.body;
		if (!profileImage) {
			return res.status(400).json({success: false, msg: "Invalid Paramas!"});
		}
		const obj = {
			profileImage
		}

		await userServices.updateUser(id, obj);
		res.status(200).json({success: true});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};

const getUserAccountDetails = async (req, res, next) => {
	try {
		const {id} = req.user;
		const account = await Account.findOne({userId: id})
		const funds = await Fund.find({userId: id, status: 'pending'})
		const pendigWithDraw = calculateValues(funds);
		account.pendigWithDraw = pendigWithDraw;
		res.status(200).json({success: true, account});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};


const getMyReferrals = async (req, res, next) => {
	try {
		const {id} = req.user;
		const user = await User.findOne({_id: id});
		if (!user) {
			return res.status(400).json({success: false, msg: "User Required"});
		}
		let direct = [];
		let lv1 = [];
		let lv2 = [];
		let lv3 = [];
		let lv4 = [];
		let lv5 = [];
		let lv6 = [];
		let lv7 = [];
		let lv8 = [];
		let lv9 = [];

		const allDirectReferrals = await userServices.getMuitipleUsers({referralUsername: user.username});
		if (allDirectReferrals.length > 0) {
			direct = [...direct, ...allDirectReferrals]
			for (let i = 0; i < direct.length; i++) {
				const lv1Users = await userServices.getMuitipleUsers({referralUsername: direct[i].username})
				lv1 = [...lv1, ...lv1Users]
			}
			for (let i = 0; i < lv1.length; i++) {
				const lv2Users = await userServices.getMuitipleUsers({referralUsername: lv1[i].username})
				lv2 = [...lv2, ...lv2Users]
			}
			for (let i = 0; i < lv2.length; i++) {
				const l3Users = await userServices.getMuitipleUsers({referralUsername: lv2[i].username})
				lv3 = [...lv3, ...l3Users]
			}
			for (let i = 0; i < lv3.length; i++) {
				const l4Users = await userServices.getMuitipleUsers({referralUsername: lv3[i].username})
				lv4 = [...lv4, ...l4Users]
			}
			for (let i = 0; i < lv4.length; i++) {
				const l5Users = await userServices.getMuitipleUsers({referralUsername: lv4[i].username})
				lv5 = [...lv5, ...l5Users]
			}
			for (let i = 0; i < lv5.length; i++) {
				const l6Users = await userServices.getMuitipleUsers({referralUsername: lv5[i].username})
				lv6 = [...lv6, ...l6Users]
			}
			for (let i = 0; i < lv6.length; i++) {
				const l7Users = await userServices.getMuitipleUsers({referralUsername: lv6[i].username})
				lv7 = [...lv7, ...l7Users]
			}
			for (let i = 0; i < lv7.length; i++) {
				const l8Users = await userServices.getMuitipleUsers({referralUsername: lv7[i].username})
				lv8 = [...lv8, ...l8Users]
			}
			for (let i = 0; i < lv8.length; i++) {
				const l9Users = await userServices.getMuitipleUsers({referralUsername: lv8[i].username})
				lv9 = [...lv9, ...l9Users]
			}
		}
		const referrals = {
			direct,
			lv1,
			lv2,
			lv3,
			lv4,
			lv5,
			lv6,
			lv7,
			lv8,
			lv9
		}
		let directReferrals = direct.length
		let indirectReferrals = lv1.length + lv2.length + lv3.length + lv4.length + lv5.length + lv6.length + lv7.length + lv8.length + lv9.length

		res.status(200).json({success: true, referrals, directReferrals, indirectReferrals});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};

module.exports = {
	updateuserDetails,
	getAllUsers,
	uploadProfileImage,
	getUserAccountDetails,
	getMyReferrals,
	getMessage,
	updateMessage
};
