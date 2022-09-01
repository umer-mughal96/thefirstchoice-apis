const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ReplySchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		ticketNumber: {
			type: String,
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
