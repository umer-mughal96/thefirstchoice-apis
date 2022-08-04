const mongoose = require("mongoose");
const Schema = mongoose.Schema;
let AutoIncrement = require('mongoose-sequence')(mongoose);

const MembershipSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		membership_id: {
			type: Number,
		},
		daily_income : {
			type : Number,
			required : true
		},
		amount_to_pay : {
			type : Number,
			required : true
		},
		validity : {
			type : String,
			required : true
		}
	},
	{
		timestamps: true,
	}
);
module.exports = mongoose.model("membership", MembershipSchema);
