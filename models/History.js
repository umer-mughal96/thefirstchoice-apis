const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const shortid = require('shortid');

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
		serialNumber: {
			type: String,
			required: true,
			default: () => shortid.generate()
		},
		level : {
			type : Number,
		}
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("history", HistorySchema);
