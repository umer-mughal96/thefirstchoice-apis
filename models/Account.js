const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const AccountDetailsSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		totalBalance: {
			type: Number,
			default: 0
		},
		totalEarning: {
			type: Number,
			default: 0
		},
		myEarning: {
			type: Number,
			default: 0
		},
		referralEarning: {
			type: Number,
			default: 0
		},
		withdrawBnous: {
			type: Number,
			default: 0
		},
		availableDeposit: {
			type: Number,
			default: 0
		},
		totalDeposit: {
			type: Number,
			default: 0
		},
		totalWithdraw: {
			type: Number,
			default: 0
		},
		pendingWithdraw: {
			type: Number,
			default: 0
		},
		directReferral: {
			type: Number,
			default: 0
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("account", AccountDetailsSchema);
