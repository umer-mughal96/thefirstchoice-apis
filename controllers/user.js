const {updateUser, getUser} = require("../services/user");
const bcrypt = require("bcrypt");
const userServices = require('../services/user');
const Account = require("../models/Account");

const updateuserDetails = async (req, res, next) => {
	try {
		const {id} = req.user;
		const {old_password, new_password} = req.body;
		const user = await getUser({_id: id});
		const isMatch = await bcrypt.compare(old_password, user.password);
		if (!isMatch) res.status(404).json({success: true, msg: "Wrong password"})
		if (old_password && new_password) {
			const salt = await bcrypt.genSalt(10);
			let newHashedPassword = await bcrypt.hash(new_password, salt);
			await updateUser(id, {password: newHashedPassword})
			res.status(200).json({success: true, msg: "User Updated Successfully"});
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
		const allUsers = await userServices.getAllUsers()
		res.status(200).json({success: true, users: allUsers});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};

const uploadProfileImage = async (req, res, next) => {
	try {
		const {id} = req.user;
		const obj = {
			profileImage : `${process.env.SERVER_URL}/images/${req.file.filename}`
		}

		await userServices.updateUser(id , obj);
		res.status(200).json({success: true});
	} catch (err) {
		console.log(err)
		res.status(500).json({success: false, error: err.message});
	}
};

const getUserAccountDetails = async (req, res, next) => {
	try {
		const {id} = req.user;
		const account =await  Account.findOne({userId : id})
		res.status(200).json({success: true , account });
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
