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
			required: true
		},
		packageAmount: {
			type: Number,
			required: true
		},
		isPaid: {
			type: Boolean,
			required: true,
		},
		expiry: {
			type: Date,
			required: true
		},
		unlockLevels: {
			type: Number,
			required: true
		}
	},
	{
		timestamps: true,
	}
);
module.exports = mongoose.model("membership", MembershipSchema);
