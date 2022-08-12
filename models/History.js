const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const HistorySchema = new Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		receiptType : {
			type: String,
			enum: ['direct','indirect','roi' , 'package', 'e-money-transfer','fund-approved'],
			required : true
		},
		amount: {
			type: Number,
			required: true
		},
		from : {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},
		to : {
			type: mongoose.Schema.Types.ObjectId,
			required: true,
			ref: "User",
		},

	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("history", HistorySchema);
