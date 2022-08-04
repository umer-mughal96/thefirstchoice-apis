const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const FundSchema = new Schema(
	{
		parent_refferal: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		child_referral: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		referral_count_of_parent: {
			type: Number,
			required: true,
			default: 0, 
			max: 10,
		},


	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("fund", FundSchema);
