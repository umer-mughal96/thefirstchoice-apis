const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const HistorySchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		receipt_type : {
			type: String,
			enum: ['comission','referral','fund'],
			required : true
		},
		amount: {
			type: Number,
			required: true
		},
		fromId : {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		}

	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("history", HistorySchema);
