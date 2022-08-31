const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const shortid = require('shortid');

const SupportSchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		question: {
			type: String,
			required: true
		},
		subject: {
			type: String,
			required: true
		},
		message: {
			type: String,
			required: true
		},
		ticketNumber: {
			type: String,
			required: true,
			default: () => shortid.generate()
		},
		status: {
			type: String,
			enum: ['pending', 'processing', 'resolved'],
			default: 'pending'
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("support", SupportSchema);
