const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ReplySchema = new Schema(
	{

		ticketNumber: {
			type: Number,
			required: true
		},
		text: {
			type: String
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("reply", ReplySchema);
