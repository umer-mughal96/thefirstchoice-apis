const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const MembershipSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		membershipId: {
			type: Number,
		},
		dailyIncome: {
			type: Number,
			required: true
		},
		isActive: {
			type: Boolean,
		},
		packageAmount: {
			type: Number,
			required: true
		},
		isPaid: {
			type: Boolean,
			required: true,
		},
		expired: {
			type: Boolean,
			default : false
		},
		expiry: {
			type: Date,
		},
		unlockLevels: {
			type: Number,
			required: true
		},
		network : {
			type : Boolean,
			default : false
		},
		roiStart : {
			type : Boolean,
			default : false
		}
	},
	{
		timestamps: true,
	}
);
module.exports = mongoose.model("membership", MembershipSchema);
