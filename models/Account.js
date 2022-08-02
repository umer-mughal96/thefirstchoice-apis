const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const AccountDetailsSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		total_balance: {
			type: Number,
			default: 0
		},
		total_earning: {
			type: Number,
			default: 0
		},
		my_earning: {
			type: Number,
			default: 0
		},
		referral_earning: {
			type: Number,
			default: 0
		},
		withdraw_bnous: {
			type: Number,
			default: 0
		},
		available_deposit: {
			type: Number,
			default: 0
		},
		total_deposit: {
			type: Number,
			default: 0
		},
		total_withdraw: {
			type: Number,
			default: 0
		},
		pending_withdraw: {
			type: Number,
			default: 0
		},
		direct_referral: {
			type: Number,
			default: 0
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("account", AccountDetailsSchema);
