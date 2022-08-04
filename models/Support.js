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
		ticket_number : {
			type : Number,
			required : true
		},
		status : {
			type : String,
			required : true,
			enum : ['completed' , 'pending' , 'rejected'],
			default : 'pending'
		},
		action : {
			type : String,
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("account", SupportSchema);
