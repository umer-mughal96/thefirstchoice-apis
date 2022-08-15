const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const userServices = require('../services/user');
const Account = require("../models/Account");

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

const uploadProfileImage = async (req, res, next) => {
	try {
		const {id} = req.user;
		const obj = {
			profileImage: `${process.env.SERVER_URL}/images/${req.file.filename}`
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
		res.status(200).json({success: true, account});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};

module.exports = {
	updateuserDetails,
	getAllUsers,
	uploadProfileImage,
	getUserAccountDetails
};
