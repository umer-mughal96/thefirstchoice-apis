const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const SupportSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		question : {
			type : String,
			required : true
		},
		subject : {
			type : String,
			required : true
		},
		message : {
			type : String,
			required : true
		},
		ticketNumber : {
			type : Number,
			required : true
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("support", SupportSchema);
