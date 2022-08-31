const Account = require("../models/Account");
const User = require("../models/User");

const getUser = (obj) => {
	return User.findOne(obj);
};

const searchUsersByName = (title) => {
    let s = `.*${title}.*`
    return User.aggregate([{ "$match": { "username": { $regex: s.toString(), $options: 'i' } } }])
};

const getMuitipleUsers = (object) => User.find(object).select('username fullName createdAt phoneNumber').populate('activeMembershipRef')

const getAllConditionalUsers = (condition) => {
	return User.find(condition).select("-password");
};

const getAllUsers = (query, pagination) => {
	query.role = 'user'
	return User.find(query, {}, pagination).select("-password").sort({$natural:-1});
};

const updateUser = (id, obj) => {
	return User.findOneAndUpdate({_id: id}, {$set: obj}, {new: true});
};

const getCompanyAccount = (id) => Account.findOne({userId: id});
const deleteUser = (id, obj) => {
	return User.findOneAndDelete({_id: id});
};

const getPackagesDetail = () => {
	return User.find().select("package");
};

module.exports = {
	getUser,
	getAllConditionalUsers,
	getAllUsers,
	updateUser,
	deleteUser,
	getPackagesDetail,
	getCompanyAccount,
	getMuitipleUsers,
	searchUsersByName
};
