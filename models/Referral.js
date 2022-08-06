const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ReferralSchema = new Schema(
	{
		directReferralId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		


	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("referral", ReferralSchema);
