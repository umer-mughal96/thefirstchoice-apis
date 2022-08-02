const mongoose = require("mongoose");
const Schema = mongoose.Schema;
let AutoIncrement = require('mongoose-sequence')(mongoose);

const MembershipSchema = new Schema(
	{
		membership_id: {
			type: Number,
		},
		daily_income : {
			type : Number,
			required : true
		},
		total_amount : {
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
MembershipSchema.plugin(AutoIncrement, {inc_field: 'membership_id'});
module.exports = mongoose.model("membership", MembershipSchema);
